/* =================== CREW LESSON MAKER (Books 5-8, 2026-12-23) ===================
   One plain description per lesson (tools/crew/books/bNuM.js) -> the 9 slides: cover, 7 stages, goodbye.
   Marc's rules: everything on screen at once, simple slides, comic look, a different speaking game in every lesson of a unit,
   a tap alone never finishes a turn (the child speaks, the teacher ticks "They said it"). */
const CK=ORDER.concat(['you']);
// ---- parsing the short notation ----
const ps=s=>String(s).split(' | ').map(x=>x.trim()).filter(Boolean);
const parts=s=>String(s).split(' > ').map(x=>x.trim());
// "⚽ played soccer" -> {p,t}
const pi=s=>{s=String(s).trim();const i=s.indexOf(' ');return i<0?{p:s,t:''}:{p:s.slice(0,i),t:s.slice(i+1).trim()};};
// "mark.excited#cheer: Hi! ^⚽" -> {c,e,z,t,x}
const pl=s=>{const m=/^(\w+)(?:\.(\w+))?(?:#(\w+))?:\s*(.*?)(?:\s*\^(\S+))?$/.exec(String(s).trim());if(!m||!CK.includes(m[1]))throw new Error('bad line: '+s);return {c:m[1],e:m[2]||'happy',z:m[3],t:m[4],x:m[5]};};
const fill=(f,a)=>{let i=0;a=[].concat(a);return f.replace(/___/g,()=>{const v=a[i++];return v==null?'___':v;});};
const gapH=t=>T(t).replace(/___([.?!,”]*)/g,(m,a)=>`<span class="nw">${GAP}${a}</span>`);
const PAL=['#FFF3B8','#FFE0DC','#E0EAF8','#EEE4FA','#D9F2DD','#FDE3EE'];
// ---- pictures ----
// '⚽' icon · '%tape' drawn art · '@mark.happy' face · '@mark#ball' full figure · '=3:00' big text · 'A+B' small B in the corner · '*.5' smaller · '#store' background scene
function ink(b){return `<svg class="ink" viewBox="-2.5 -2.5 37 37" aria-hidden="true"><g filter="url(#csink)">${b}</g></svg>`;}
function pic1(s){
  // '👦&👧' = several pictures side by side
  if(s[0]!=='='&&s.includes('&')){const a=s.split('&'),w=122/a.length;return a.map((k,i)=>`<div style="position:absolute;left:${i*(100-w)/(a.length-1)}%;width:${w}%;top:0;bottom:0"><div class="p0" style="inset:0">${pic1(k)}</div></div>`).join('');}
  if(s[0]==='=')return `<div class="cstx fitb" data-fs="120" data-min="18">${T(s.slice(1).replace(/_/g,' '))}</div>`;
  if(s[0]==='%'){const a=CSART[s.slice(1)];if(!a)throw new Error('no art '+s);return a;}
  if(s[0]==='#'&&s.length>1)return CSCENE(s.slice(1));
  if(s[0]==='@'){const m=/^@(\w+)(?:\.(\w+))?(?:#(\w+))?$/.exec(s);if(!m||!CH[m[1]])throw new Error('bad pic '+s);
    return m[3]?`<img class="fg" src="${A}${m[1]}_${C4POSE[m[1]].includes(m[3])?m[3]:'stand'}.png" alt="">`:`<img src="${EXPR_DIR}${m[1]}_${c4e(m[1],m[2]||'happy')}.png" alt="">`;}
  const k=[...s].filter(c=>c!=='\uFE0F').join('');const b=window.CSICONS&&window.CSICONS[k];if(!b)throw new Error('no icon '+s);return ink(b);}
function pic(s,o){o=o||{};if(!s)return '';let [a,b]=s.length>1&&s.includes('+')?s.split('+'):[s];let sc=1;const m=/^(.*)\*([\d.]+)$/.exec(a);if(m){a=m[1];sc=+m[2];}
  return `<div class="csp${o.sh?' sil':''}"><div class="p0" style="${sc!==1?`transform:scale(${sc})`:''}">${pic1(a)}</div>${b?`<div class="p1">${pic1(b)}</div>`:''}</div>`;}
// ---- pieces ----
const HT='c4dots';
// A comic card: picture + label (both always fit).
function cc(x,y,w,h,o){o=o||{};const lh=o.t?Math.max(46,Math.min(92,h*.27)):0;return `<div class="csc${o.on?' on':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''}${o.act!=null?` data-act="${o.act}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${o.act!=null?'cursor:pointer;':''}${o.rot?`transform:rotate(${o.rot}deg);`:''}">`+
  `<div class="cp ${HT}" style="background-color:${o.bg||'#fff'};bottom:${lh}px">${o.html||pic(o.p,o)}</div>${o.t?`<div class="cl" style="height:${lh}px"><span class="fitb" data-fs="${o.fs||38}" data-min="17">${gapH(o.t)}</span></div>`:''}`+
  (o.num?`<div class="cn">${o.num}</div>`:'')+(o.tag?`<div class="ct">${T(o.tag)}</div>`:'')+(o.ok?`<div class="ck">✓</div>`:'')+`</div>`;}
// A speech bubble inside a region (x,y,w,h): sits at the bottom of it, tail down (t = l, c, r), text shrinks to fit.
function cb(x,y,w,h,t,o){o=o||{};return `<div class="cbz ${o.v||''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="cb fitb ${o.you?'cyou':''} ${o.on?'on':''} ${o.ok?'okb':''} t${o.tail||'c'}" data-fs="${o.fs||42}" data-min="20"${o.act!=null?` data-act="${o.act}" style="cursor:pointer"`:''}${o.id?` id="${o.id}"`:''}>${gapH(t)}</div></div>`;}
const cpan=(x,y,w,h,inner,o)=>c4pan(x,y,w,h,inner,o);
const pills=(a,y,h,fs,x,w)=>`<div class="cspr fitb" data-fs="${fs||42}" data-min="20" data-self="1" style="left:${x==null?30:x}px;top:${y}px;width:${w||1540}px;height:${h||90}px">${a.map(t=>`<span>${gapH(t)}</span>`).join('')}</div>`;
const strip=a=>`<div class="csst"><b>YOU CAN SAY</b><div class="fitb" data-fs="38" data-min="20" data-self="1">${a.map(t=>`<span>${gapH(t)}</span>`).join('')}</div></div>`;
// friends in a scene panel W x H with bubbles. L = lines [{c,e,z,t,x}].
const FASP={mj:.33,mark:.33,nell:.33,june:.33,lucy:.33};
const POSE4={excited:'cheer',laughing:'cheer',thinking:'think',worried:'talk',happy:'talk',surprised:'talk',confused:'think',neutral:'stand',kind:'listen',sad:'stand',frustrated:'arms',determined:'arms',winking:'thumbs'};
function crowd(L,W,H,o){o=o||{};const n=L.length,cw=W/n,fh=H*(o.fz||1.3),top=o.top||H*.44;let h='';
  L.forEach((l,i)=>{const pose=l.z||POSE4[l.e]||'talk',cx=cw*(i+.5)-(l.x?70:0);
    h+=`<img src="${A}${l.c}_${C4POSE[l.c].includes(pose)?pose:C4POSE[l.c].includes('talk')?'talk':'stand'}.png" alt="" style="position:absolute;left:${cx}px;top:${top}px;height:${fh}px;transform:translateX(-50%)">`;
    if(l.x)h+=`<div style="position:absolute;left:${cx+95}px;top:${top+(H-top)*.42}px;width:170px;height:170px">${pic(l.x)}</div>`;});
  return h;}
const crowdB=(L,X,Y,W,H,o)=>{o=o||{};const n=L.length,cw=W/n,top=o.top||H*.44;return L.map((l,i)=>l.t?cb(X+cw*i+18,Y+(o.pad||14),cw-36,top-(o.pad||14)-14,l.t,{fs:o.fs||44,tail:'c'}):'').join('');};
// ---- text that always fits ----
function fitAll(root){root.querySelectorAll('.fitb').forEach(el=>{let f=+el.dataset.fs,mn=+el.dataset.min||18;const box=el.dataset.self?el:el.parentElement;el.style.fontSize=f+'px';
  const bad=()=>el.dataset.self?(el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1||[...el.children].some(k=>k.offsetWidth>el.clientWidth-26)):(el.offsetHeight>box.clientHeight||el.scrollWidth>el.clientWidth+1||el.offsetWidth>box.clientWidth);
  while(f>mn&&bad()){f-=2;el.style.fontSize=f+'px';}if(bad())el.dataset.over=1;});}
try{document.fonts.ready.then(()=>fitAll(stage));setTimeout(()=>fitAll(stage),1500);}catch(e){}
(function(){const st=document.createElement('style');st.textContent=`
.csp{position:absolute;inset:0}.csp .p0{position:absolute;inset:4%}.csp .p0>svg,.csp .p0>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.csp .p0>img.fg{object-fit:cover;object-position:50% 0;height:100%;width:100%;object-fit:contain}
.csp .p1{position:absolute;right:2%;bottom:2%;width:44%;height:44%}.csp .p1>svg,.csp .p1>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.csp.sil .p0>svg,.csp.sil .p1>svg{filter:brightness(0) opacity(.8)}
.cstx{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:400 120px/1 Bangers,Impact,sans-serif;letter-spacing:2px;color:#16223F}
.csc{position:absolute;z-index:4;background:#fff;border:5px solid #111;border-radius:8px;box-shadow:7px 7px 0 #111;box-sizing:border-box}
.csc .cp{position:absolute;left:0;right:0;top:0;overflow:hidden;border-radius:3px 3px 0 0}
.csc .cl{position:absolute;left:0;right:0;bottom:0;border-top:4px solid #111;background:#fff;display:flex;align-items:center;justify-content:center;padding:0 8px;box-sizing:border-box;font:900 38px/1.05 Nunito,system-ui,sans-serif;color:#16223F;text-align:center;border-radius:0 0 3px 3px;overflow:hidden}
.csc .cl span{max-width:100%}
.csc.on{box-shadow:0 0 0 8px #EF8A68,11px 11px 0 #111;z-index:5}.csc.ok{box-shadow:0 0 0 7px #29965C,10px 10px 0 #111}.csc.dim{opacity:.4}
.csc .cn{position:absolute;left:-14px;top:-14px;width:46px;height:46px;background:#111;color:#fff;font:400 32px/48px Bangers,Impact,sans-serif;text-align:center;z-index:3}
.csc .ct{position:absolute;right:-12px;top:-14px;background:#FFD84D;border:4px solid #111;font:400 36px/1 Bangers,Impact,sans-serif;padding:6px 12px 2px;z-index:3;transform:rotate(4deg);color:#111}
.csc .ck{position:absolute;right:-16px;top:-16px;width:52px;height:52px;border-radius:50%;background:#29965C;border:4px solid #111;color:#fff;font:900 34px/50px Nunito,sans-serif;text-align:center;z-index:4}
.csc.back .cp{background:#16223F!important}.csc.back .cstx{color:#FFD84D}
.cbz{position:absolute;z-index:7;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}.cbz.mid{align-items:center}.cbz.top{align-items:flex-start}
.cb{pointer-events:auto;position:relative;max-width:100%;box-sizing:border-box;background:#fff;border:5px solid #111;border-radius:28px;box-shadow:6px 6px 0 #111;padding:10px 24px;font:700 42px/1.13 'Comic Neue','Comic Sans MS',system-ui,sans-serif;color:#111;text-align:center;margin-bottom:22px}
.cb:after{content:"";position:absolute;width:28px;height:28px;background:inherit;border:5px solid #111;border-top:0;border-left:0;bottom:-19px;left:50%;margin-left:-14px;transform:rotate(45deg)}
.cb.tl:after{left:60px}.cb.tr:after{left:auto;right:46px}.cb.tn{margin-bottom:0}.cb.tn:after{display:none}
.cb.cyou{background:#FFF3B8;border-style:dashed}.cb.cyou:after{border-style:dashed}.cb.on{box-shadow:0 0 0 7px #EF8A68,9px 9px 0 #111}.cb.okb{box-shadow:0 0 0 7px #29965C,9px 9px 0 #111}
.cb .gap,.csst .gap,.csc .gap{display:inline-block;min-width:1.9em;height:.85em;border-bottom:5px solid #EF8A68;margin:0 6px;vertical-align:baseline}
.nw{white-space:nowrap;display:inline!important;border:0!important;background:none!important;box-shadow:none!important;padding:0!important}
.cspr{position:absolute;z-index:6;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:12px 20px;font:900 42px/1.1 Nunito,system-ui,sans-serif;color:#16223F;overflow:hidden;padding:4px 10px 12px;box-sizing:border-box}
.cspr>span{background:#fff;border:4px solid #111;border-radius:18px;box-shadow:6px 6px 0 #EF8A68;padding:7px 24px;white-space:nowrap}.cspr .gap{display:inline-block;min-width:1.7em;height:.85em;border:0;border-bottom:5px solid #EF8A68;border-radius:0;box-shadow:none;padding:0;margin:0 6px;background:none}
.csst{position:absolute;left:0;right:0;bottom:0;height:128px;background:#fff;border-top:6px solid #111;z-index:8;display:flex;align-items:center;gap:18px;padding:0 26px;box-sizing:border-box}
.csst b{font:400 32px/1 Bangers,Impact,sans-serif;letter-spacing:1.5px;color:#111;width:90px;flex:none}
.csst>div{flex:1;height:112px;display:flex;flex-wrap:wrap;align-items:center;align-content:center;gap:8px 14px;font:800 38px/1.1 Nunito,system-ui,sans-serif;color:#16223F;overflow:hidden}
.csst>div>span{border:4px solid #111;border-radius:26px;padding:5px 20px;background:#FFF3B8;white-space:nowrap}.csst>div>span:nth-child(2n){background:#E7DAF7}.csst>div>span:nth-child(3n){background:#D8E5F7}
.csb{position:absolute;z-index:8;cursor:pointer;font:400 46px/1 Bangers,Impact,sans-serif;letter-spacing:2px;background:#FFD84D;color:#111;border:5px solid #111;box-shadow:6px 6px 0 #111;padding:12px 26px 6px;white-space:nowrap}
.csd{position:absolute;z-index:6;left:0;right:0;top:838px;display:flex;justify-content:center;gap:8px}.csd i{width:46px;height:46px;opacity:.25;filter:grayscale(1)}.csd i.on{opacity:1;filter:none}
.csfx{position:absolute;z-index:9;pointer-events:none;font:400 64px/1 Bangers,Impact,sans-serif;letter-spacing:3px;color:#FFD84D;-webkit-text-stroke:3px #111;text-shadow:5px 5px 0 #111;animation:cspop .35s ease-out}
@keyframes cspop{from{transform:scale(.3) rotate(-20deg);opacity:0}}@keyframes cspin{from{transform:rotate(var(--a))}to{transform:rotate(var(--b))}}
.stage.b5 .bbh{border-radius:0}.stage.b5 .bbi{font-size:44px}
@media(prefers-reduced-motion:reduce){.csfx{animation:none}}
`;document.head.appendChild(st);
const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute"><defs><filter id="csink" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius=".75" result="d"/><feFlood flood-color="#111"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="csdots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#000" opacity=".16"/></pattern></defs></svg>';document.body.appendChild(d);})();
