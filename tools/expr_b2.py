"""Book 2 extra faces (TEMPORARY art, see FUTURE-ASSETS.md): worried, scared, angry, calm, cold, hot.
Made like tools/expr.py: only the eyes, brows and mouth of each character's own approved front art are redrawn.
Run: python3 tools/expr_b2.py shared/expressions [isla zoe alex leo]"""
import sys, math, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from detect import detect, CH, A

OUTDIR = sys.argv[1]
K = {'isla': 6, 'zoe': 6, 'alex': 2, 'leo': 2}
O = {'isla': 2, 'zoe': 2, 'alex': 1, 'leo': 1}
OUT = (26, 26, 26, 255); INSIDE = (52, 24, 24, 255); TONGUE = (234, 110, 104, 255)
DROP = (120, 190, 245, 255)
EXPRS = ['worried', 'scared', 'angry', 'calm', 'cold', 'hot']

def quad(p0, c, p2, n=40):
    return [((1-t)**2*p0[0]+2*(1-t)*t*c[0]+t*t*p2[0], (1-t)**2*p0[1]+2*(1-t)*t*c[1]+t*t*p2[1]) for t in [i/n for i in range(n+1)]]

def line(d, pts, w, col=OUT):
    d.line(pts, fill=col, width=max(1, int(round(w))), joint='curve')
    r = w/2
    for p in (pts[0], pts[-1]): d.ellipse([p[0]-r, p[1]-r, p[0]+r, p[1]+r], fill=col)

def make(name):
    info = detect(name); k = K[name]
    src = Image.open(A+CH[name][0]+'.png').convert('RGBA')
    big = src.resize((src.width*k, src.height*k), Image.LANCZOS)
    orig = np.asarray(big).copy()
    rr, gg, bb = orig[..., 0].astype(int), orig[..., 1].astype(int), orig[..., 2].astype(int)
    protect = (bb > 120) & (rr < 90) & (bb - rr > 60) if name == 'leo' else np.zeros(rr.shape, bool)
    mx0, my0, mx1, my1 = [v*k for v in info['mouth']]
    mw, mh = mx1-mx0, my1-my0; cx = (mx0+mx1)/2
    lw = mw*0.075
    sk = (np.abs(orig[..., :3].astype(int)-np.array(info['skin'])).sum(-1) < 60) & (orig[..., 3] > 250)
    sig = lw*3
    wsum = ndi.gaussian_filter(sk.astype(float), sig)+1e-6
    SKIN = np.stack([ndi.gaussian_filter(orig[..., c]*sk, sig)/wsum for c in range(3)], -1)
    SKIN = np.concatenate([np.clip(SKIN, 0, 255), np.full(SKIN.shape[:2]+(1,), 255)], -1).astype(np.uint8)
    eyes = [(x0*k, y0*k, (x1+1)*k, (y1+1)*k) for (x0, y0, x1, y1, _) in info['eyes']]
    EH = max(e[3]-e[1] for e in eyes)
    def blend(im, m8):
        w = ndi.gaussian_filter((m8 > 127).astype(float), lw*.5)[..., None]
        w[protect] = 0
        a = np.asarray(im).astype(float); out = a*(1-w)+SKIN.astype(float)*w
        out[..., 3] = a[..., 3]
        return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    def mask(fn):
        m = Image.new('L', big.size, 0); fn(ImageDraw.Draw(m)); return np.asarray(m)
    def cheeks(im, col, a=110):
        lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
        for (x0, y0, x1, y1) in eyes:
            ecx = (x0+x1)/2; ew = x1-x0; cy = y1+.55*(y1-y0)
            dl.ellipse([ecx-ew*.75, cy-ew*.32, ecx+ew*.75, cy+ew*.32], fill=col[:3]+(a,))
        lay = Image.fromarray((ndi.gaussian_filter(np.asarray(lay).astype(float), [lw*.8, lw*.8, 0])).astype(np.uint8))
        return Image.alpha_composite(im, lay)
    def drop(d, tx, ty, tr):
        d.polygon([(tx, ty-tr*2.2), (tx-tr, ty), (tx+tr, ty)], fill=DROP)
        d.ellipse([tx-tr, ty-tr, tx+tr, ty+tr], fill=DROP, outline=OUT, width=max(1, int(round(lw*.6))))
        d.line([(tx-tr*.95, ty-tr*.3), (tx, ty-tr*2.2), (tx+tr*.95, ty-tr*.3)], fill=OUT, width=max(1, int(round(lw*.6))))
    res = {}
    for ex in EXPRS:
        im = big.copy(); d = ImageDraw.Draw(im)
        # ---------- brows ----------
        # up = inner end raised (worried, scared, cold); down = inner end lowered (angry)
        tilt = {'worried': .30, 'scared': .42, 'cold': .30, 'angry': -.34}.get(ex)
        if tilt is not None:
            for i, (x0, y0, x1, y1) in enumerate(eyes):
                ew = x1-x0; inner_right = (i == 0)
                base = y0-.30*EH; e = ew*.12
                yi = base-tilt*EH*.55; yo = base+tilt*EH*.15
                p_in = (x1+e, yi) if inner_right else (x0-e, yi)
                p_out = (x0-e*1.6, yo) if inner_right else (x1+e*1.6, yo)
                mid = ((p_in[0]+p_out[0])/2, (p_in[1]+p_out[1])/2-EH*.06)
                line(d, quad(p_out, mid, p_in), lw*1.7)
        # ---------- eyes ----------
        for i, (x0, y0, x1, y1) in enumerate(eyes):
            e = lw*2.0; ew, eh = x1-x0, y1-y0; ecx = (x0+x1)/2
            ell = [x0-e, y0-e, x1+e, y1+e]
            inner_right = (i == 0)
            if ex == 'calm':
                im = blend(im, mask(lambda m: m.ellipse(ell, fill=255))); d = ImageDraw.Draw(im)
                line(d, quad((x0, y0+.48*eh), (ecx, y0+.86*eh), (x1, y0+.48*eh)), lw*1.3)
            elif ex == 'angry':
                # lid comes down over the top of the eye (angry: slanted to the inside, hot: flat and heavy)
                if ex == 'angry':
                    yi, yo = y0+.42*eh, y0+.10*eh
                    yl, yr = (yo, yi) if inner_right else (yi, yo)
                    curve = [(x0-e, yl), (x1+e, yr)]
                else:
                    curve = quad((x0-e, y0+.40*eh), (ecx, y0+.50*eh), (x1+e, y0+.40*eh))
                em = Image.new('L', im.size, 0); ImageDraw.Draw(em).ellipse(ell, fill=255)
                pm = Image.new('L', im.size, 0); ImageDraw.Draw(pm).polygon([(ell[0]-2, ell[1]-2)]+curve+[(ell[2]+2, ell[1]-2)], fill=255)
                im = blend(im, np.minimum(np.asarray(em), np.asarray(pm))); d = ImageDraw.Draw(im)
                ln = Image.new('RGBA', im.size, (0, 0, 0, 0)); line(ImageDraw.Draw(ln), curve, lw*1.25)
                la = np.asarray(ln).copy(); la[np.asarray(em) < 128] = 0
                im = Image.alpha_composite(im, Image.fromarray(la)); d = ImageDraw.Draw(im)
        # ---------- mouth ----------
        pad = lw*1.2
        im = blend(im, mask(lambda m: m.rounded_rectangle([mx0-pad, my0-pad, mx1+pad, my1+pad], radius=mh*.4, fill=255))); d = ImageDraw.Draw(im)
        if ex == 'worried':
            # small wobbly line, corners down
            pts = [(cx-.26*mw+t*.52*mw, my0+.55*mh+.10*mh*math.sin(t*2*math.pi)+.16*mh*abs(t-.5)*2) for t in [j/40 for j in range(41)]]
            line(d, pts, lw*1.1)
        elif ex == 'scared':
            rx, ry = .22*mw, .34*mh; cy = my0+.55*mh
            d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=INSIDE, outline=OUT, width=max(1, int(round(lw))))
            d.chord([cx-rx*.8, cy-ry*.95, cx+rx*.8, cy-ry*.15], 180, 360, fill=(255, 255, 255, 255))
        elif ex == 'angry':
            line(d, quad((cx-.24*mw, my0+.80*mh), (cx, my0+.30*mh), (cx+.24*mw, my0+.80*mh)), lw*1.2)
        elif ex == 'calm':
            line(d, quad((cx-.22*mw, my0+.40*mh), (cx, my0+.62*mh), (cx+.22*mw, my0+.40*mh)), lw*1.05)
        elif ex == 'cold':
            # teeth chattering: a white band with tooth lines
            x0m, x1m, y0m, y1m = cx-.36*mw, cx+.36*mw, my0+.25*mh, my0+.90*mh
            d.rounded_rectangle([x0m, y0m, x1m, y1m], radius=(y1m-y0m)*.3, fill=(255, 255, 255, 255), outline=OUT, width=max(1, int(round(lw*.9))))
            d.line([(x0m, (y0m+y1m)/2), (x1m, (y0m+y1m)/2)], fill=OUT, width=max(1, int(round(lw*.6))))
            for j in range(1, 4):
                xx = x0m+(x1m-x0m)*j/4; d.line([(xx, y0m), (xx, y1m)], fill=OUT, width=max(1, int(round(lw*.6))))
        elif ex == 'hot':
            rx, ry = .20*mw, .30*mh; cy = my0+.55*mh
            d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=INSIDE, outline=OUT, width=max(1, int(round(lw))))
            d.ellipse([cx-rx*.7, cy, cx+rx*.7, cy+ry*.95], fill=TONGUE)
            d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], outline=OUT, width=max(1, int(round(lw))))
        # extras
        x0, y0, x1, y1 = eyes[1]; ew = x1-x0
        if ex == 'scared':
            drop(d, x1+ew*.55, y0+ew*.05, ew*.16)
        if ex == 'hot':
            im = cheeks(im, (240, 80, 60), 120); d = ImageDraw.Draw(im)
            drop(d, x1+ew*.6, y0-ew*.1, ew*.15); x0b, y0b, x1b, _ = eyes[0]; drop(d, x0b-(x1b-x0b)*.55, y0b+ew*.25, ew*.13)
        a = np.asarray(im).copy(); a[protect] = orig[protect]; a[orig[..., 3] < 10] = orig[orig[..., 3] < 10]
        im = Image.fromarray(a)
        o = O[name]
        im = im.resize((src.width*o, src.height*o), Image.LANCZOS)
        p = os.path.join(OUTDIR, f'{name}_{ex}.png'); im.save(p, optimize=True); res[ex] = p
    return res

if __name__ == '__main__':
    os.makedirs(OUTDIR, exist_ok=True)
    for n in (sys.argv[2:] or CH):
        make(n); print('done', n)
