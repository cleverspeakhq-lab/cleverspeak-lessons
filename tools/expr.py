import sys, math, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from detect import detect, CH, A

OUTDIR = sys.argv[1]
K = {'isla': 6, 'zoe': 6, 'alex': 2, 'leo': 2}   # working scale
O = {'isla': 2, 'zoe': 2, 'alex': 1, 'leo': 1}   # output scale
OUT = (26, 26, 26, 255); INSIDE = (52, 24, 24, 255); TONGUE = (234, 110, 104, 255)
EXPRS = ['happy', 'sad', 'tired', 'excited', 'surprised', 'ok']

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
    skin = tuple(info['skin'])+(255,)
    # smooth skin fill that follows the drawing's own shading (normalised blur of skin-coloured pixels)
    sk = (np.abs(orig[..., :3].astype(int)-np.array(info['skin'])).sum(-1) < 60) & (orig[..., 3] > 250)
    sig = lw*3
    wsum = ndi.gaussian_filter(sk.astype(float), sig)+1e-6
    SKIN = np.stack([ndi.gaussian_filter(orig[..., c]*sk, sig)/wsum for c in range(3)], -1)
    SKIN = np.concatenate([np.clip(SKIN, 0, 255), np.full(SKIN.shape[:2]+(1,), 255)], -1).astype(np.uint8)
    eyes = []
    for (x0, y0, x1, y1, _) in info['eyes']:
        x0, y0, x1, y1 = x0*k, y0*k, (x1+1)*k, (y1+1)*k
        eyes.append((x0, y0, x1, y1))
    def blend(im, m8):
        # feathered fill so no seam shows around the repainted area
        w = ndi.gaussian_filter((m8 > 127).astype(float), lw*.5)[..., None]
        w[protect] = 0
        a = np.asarray(im).astype(float); out = a*(1-w)+SKIN.astype(float)*w
        out[..., 3] = a[..., 3]
        return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    res = {}
    for ex in EXPRS:
        im = big.copy(); d = ImageDraw.Draw(im)
        def fill_mask(drawfn):
            m = Image.new('L', im.size, 0); drawfn(ImageDraw.Draw(m))
            return blend(im, np.asarray(m))
        # ---------- eyes ----------
        for i, (x0, y0, x1, y1) in enumerate(eyes):
            e = lw*2.0; ew, eh = x1-x0, y1-y0; ecx = (x0+x1)/2
            ell = [x0-e, y0-e, x1+e, y1+e]
            inner_right = (i == 0)  # left eye on screen: inner side is its right
            if ex == 'happy':
                im = fill_mask(lambda m: m.ellipse(ell, fill=255)); d = ImageDraw.Draw(im)
                line(d, quad((x0, y0+.62*eh), (ecx, y0-.05*eh), (x1, y0+.62*eh)), lw*1.35)
            elif ex in ('sad', 'tired'):
                if ex == 'sad':
                    yi, yo = y0+.12*eh, y0+.40*eh
                    yl, yr = (yo, yi) if inner_right else (yi, yo)
                    curve = [(x0-e, yl), (x1+e, yr)]
                else:
                    curve = quad((x0-e, y0+.42*eh), (ecx, y0+.62*eh), (x1+e, y0+.42*eh))
                m = Image.new('L', im.size, 0); dm = ImageDraw.Draw(m)
                em = Image.new('L', im.size, 0); ImageDraw.Draw(em).ellipse(ell, fill=255)
                pm = Image.new('L', im.size, 0); ImageDraw.Draw(pm).polygon([(ell[0]-2, ell[1]-2)]+curve+[(ell[2]+2, ell[1]-2)], fill=255)
                im = blend(im, np.minimum(np.asarray(em), np.asarray(pm))); d = ImageDraw.Draw(im)
                # lid line, clipped to the eye ellipse
                ln = Image.new('RGBA', im.size, (0, 0, 0, 0)); line(ImageDraw.Draw(ln), curve, lw*1.25)
                la = np.asarray(ln).copy(); la[np.asarray(em) < 128] = 0
                im = Image.alpha_composite(im, Image.fromarray(la)); d = ImageDraw.Draw(im)
        # ---------- mouth ----------
        if ex != 'happy':
            pad = lw*1.2
            im = fill_mask(lambda m: m.rounded_rectangle([mx0-pad, my0-pad, mx1+pad, my1+pad], radius=mh*.4, fill=255)); d = ImageDraw.Draw(im)
            if ex == 'sad':
                line(d, quad((cx-.30*mw, my0+.85*mh), (cx, my0+.05*mh), (cx+.30*mw, my0+.85*mh)), lw*1.15)
                # a small tear under the outer corner of the left eye (on screen)
                x0, y0, x1, y1 = eyes[0]; tx, ty, tr = x0+.15*(x1-x0), y1+.25*(y1-y0), (x1-x0)*.16
                d.polygon([(tx, ty-tr*2.2), (tx-tr, ty), (tx+tr, ty)], fill=(120, 190, 245, 255))
                d.ellipse([tx-tr, ty-tr, tx+tr, ty+tr], fill=(120, 190, 245, 255), outline=OUT, width=max(1, int(round(lw*.6))))
                d.line([(tx-tr*.95, ty-tr*.3), (tx, ty-tr*2.2), (tx+tr*.95, ty-tr*.3)], fill=OUT, width=max(1, int(round(lw*.6))))
            elif ex == 'ok':
                line(d, quad((cx-.28*mw, my0+.38*mh), (cx, my0+.66*mh), (cx+.28*mw, my0+.38*mh)), lw*1.1)
            elif ex in ('surprised', 'tired'):
                rx, ry = (.15*mw, .30*mh) if ex == 'surprised' else (.11*mw, .19*mh)
                cy = my0+(.52 if ex == 'surprised' else .55)*mh
                d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=INSIDE, outline=OUT, width=max(1, int(round(lw))))
            elif ex == 'excited':
                W2 = .56*mw; top = my0-.02*mh; depth = 1.15*mh
                pts = [(cx+W2*math.cos(t), top+depth*math.sin(t)) for t in [i/40*math.pi for i in range(41)]]
                pts += quad((cx-W2, top), (cx, top+.12*mh), (cx+W2, top))[1:-1][::-1][::-1]
                poly = [(cx+W2*math.cos(t), top+depth*math.sin(t)) for t in [i/40*math.pi for i in range(41)]] + quad((cx-W2, top), (cx, top+.14*mh), (cx+W2, top))[1:-1]
                pm = Image.new('L', im.size, 0); ImageDraw.Draw(pm).polygon(poly, fill=255)
                lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
                dl.polygon(poly, fill=INSIDE)
                dl.ellipse([cx-.32*W2*1.6, top+.62*depth, cx+.32*W2*1.6, top+1.3*depth], fill=TONGUE)
                la = np.asarray(lay).copy(); la[np.asarray(pm) < 128] = 0
                im = Image.alpha_composite(im, Image.fromarray(la)); d = ImageDraw.Draw(im)
                line(d, poly+[poly[0]], lw*1.1)
        # restore protected pixels (Leo's glasses) and the original alpha outside the face
        a = np.asarray(im).copy(); a[protect] = orig[protect]; a[..., 3] = np.maximum(a[..., 3], 0); a[orig[..., 3] < 10] = orig[orig[..., 3] < 10]
        im = Image.fromarray(a)
        o = O[name]
        im = im.resize((src.width*o, src.height*o), Image.LANCZOS)
        p = os.path.join(OUTDIR, f'{name}_{ex}.png'); im.save(p, optimize=True); res[ex] = p
    return res

if __name__ == '__main__':
    os.makedirs(OUTDIR, exist_ok=True)
    for n in (sys.argv[2:] or CH):
        make(n); print('done', n)
