/* =================== SHARED DATA (Unit 3: Birthday Party) =================== */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const N12=[1,2,3,4,5,6,7,8,9,10,11,12];
const AGE={isla:6,alex:7,leo:7,zoe:7}; // locked character ages
const BAL=['#E53935','#FFC83D','#2467C9','#29965C','#8E44AD','#FF8C1A','#FF8FB8','#1E6FD9','#EF8A68','#2EA44F','#E53935','#FFC83D'];
const pl=(n,w)=>n===1?w:w+'s';
const qty=(n,w)=>NUMW[n]+' '+pl(n,w); // "two balls"
const capQ=(n,w)=>cap(qty(n,w));
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
// Party bunting under the top bar (no words).
function bunting(){let p='';const c=['#EF8A68','#FFC83D','#2467C9','#29965C','#FF8FB8','#8E44AD'];
  for(let i=0;i<22;i++){const x=i*76;p+=`<path d="M${x+4} 8l34 56 34-56z" fill="${c[i%c.length]}" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round"/>`;}
  return `<svg class="bunt" viewBox="0 0 1600 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8q800 26 1600 0" stroke="#1A1A1A" stroke-width="5" fill="none"/>${p}</svg>`;}
// A number balloon. o: hl, ok, gone (pops once), out (already popped), float, attr.
function nBalloon(n,x,y,w,o){o=o||{};const id='bal'+n;let cls='nb'+(o.hl?' hl':'')+(o.ok?' ok':'')+(o.float?' float':'');
  if(o.out){if(fresh('pop'+n+'_'+(o.round||0)))cls+=' gone';else return '';}
  return `<div class="${cls}" style="left:${x}px;top:${y}px;width:${w}px;animation-delay:${-(n*0.37)%3}s"${o.attr?' '+o.attr:''}>${CSObj.svg('balloon','',o.col||BAL[n-1])}<b style="font-size:${w*.42}px">${n}</b></div>`;}
// A number tile: big digit, small word under it.
function nTile(n,x,y,w,h,o){o=o||{};return `<div class="tile ntile${o.hl?' hl':''}${o.done?' done':''}${o.dim?' dim':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.attr?' '+o.attr:''}><b style="font-size:${h*.55}px">${n}</b>${o.word===false?'':`<span style="font-size:${Math.max(22,h*.17)}px">${NUMW[n]}</span>`}${o.star?`<i class="fav">${STAR}</i>`:''}</div>`;}
// A centred sentence frame. html may contain GAP.
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
// n copies of a toy drawing, centred in a box (x,y,w,h). Rows of up to `per`.
function toyGroup(k,n,x,y,w,h,o){o=o||{};const per=o.per||Math.min(n,4),rows=Math.ceil(n/per),s=Math.min(w/per,h/rows)*.92;let out='';
  for(let i=0;i<n;i++){const r=Math.floor(i/per),cI=i%per,inRow=Math.min(per,n-r*per);
    const ix=x+w/2-inRow*s/2+cI*s,iy=y+h/2-rows*s/2+r*s;
    out+=`<div class="gi${o.pop&&fresh(o.pop+'_'+i)?' pop':''}" style="left:${ix}px;top:${iy}px;width:${s}px;height:${s}px"${o.attr?' '+o.attr(i):''}>${CSObj.svg(k,'',o.col)}</div>`;}
  return out;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
const GUIDE_U3=[['"Six."','"You\'re six. I\'m six too!" or "How old is Alex?" Expand, don\'t reject.'],['"Car."','"Yes, it\'s a car. Do you like cars?" Recast, then extend.'],['"Two ball."','"Two balls! Great. How many kites?" Model the plural gently.'],['"My turn!"','"Yes, it\'s your turn. Go ahead!" Answer the meaning.'],['Silence or unsure','Offer a choice, a gesture, a picture or a sentence starter. Give wait time.']];
// Every activity slide offers the teacher natural reactions (Jaypee: respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
