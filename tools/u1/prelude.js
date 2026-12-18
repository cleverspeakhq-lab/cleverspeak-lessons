/* =================== UNIT 1 "Let's Meet!" (Book 1) =================== */
// Unit 1 was hand-built first; since 2026-12-18 it uses the same player as Units 2-8 (basic style + Toolbox).
const GUIDE_U1=[['"Hi."','"Hi! Hello!" Smile and greet back. Any greeting counts.'],['"Isla."','"Yes! I\'m Isla." Then: "What\'s your name?"'],['"Happy."','"You\'re happy! I\'m happy too." Model "I\'m happy."'],['"Pen."','"Yes, it\'s a pen!" Recast, then ask again.'],['Silence or unsure','Offer a choice, a gesture, a picture or a sentence starter. Give wait time.']];
const REACT=['great','cool','wow','metoo','thatsgreat'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
const STAR=BB_STAR0();function BB_STAR0(){return '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="10" stroke-linejoin="round"/></svg>';}
const WALL1='#EEF6FF';
// Smiley faces for "I'm fine / OK / good / great" (no character feeling art for these).
const SMILE={
 fine:'<path d="M30 58q20 14 40 0" stroke="#16223F" stroke-width="6" fill="none" stroke-linecap="round"/>',
 ok:'<path d="M32 62h36" stroke="#16223F" stroke-width="6" stroke-linecap="round"/>',
 good:'<path d="M28 54q22 22 44 0z" fill="#16223F"/>',
 great:'<path d="M24 50q26 34 52 0z" fill="#16223F"/><path d="M14 22l4 8 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1z M86 22l4 8 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1z" fill="#FFC83D"/>'};
function smiley(k){const eyes=k==='great'?'<path d="M30 38q6-8 12 0M58 38q6-8 12 0" stroke="#16223F" stroke-width="6" fill="none" stroke-linecap="round"/>':'<circle cx="36" cy="38" r="6" fill="#16223F"/><circle cx="64" cy="38" r="6" fill="#16223F"/>';
  return `<svg viewBox="0 0 100 100" style="width:100%;height:100%"><circle cx="50" cy="50" r="44" fill="#FFD27A" stroke="#16223F" stroke-width="5"/>${eyes}${SMILE[k]||SMILE.fine}</svg>`;}
// A feeling card: a character face picture (happy, sad, tired, excited) or a smiley (fine, OK, good, great).
const FEEL_ART=['happy','sad','tired','excited','surprised'];
function feelPic(k,c){return FEEL_ART.includes(k)?`<div style="width:100%;height:100%;overflow:hidden;display:flex;justify-content:center"><img src="${face(c||'zoe',k)}" alt="" style="height:270%;width:auto;max-width:none;max-height:none;flex:none"></div>`:smiley(k);}
const WORDF=k=>k==='ok'?'OK':k;
// The child ("You") on screen: a simple person outline and their name.
function youBox(x,y,w,h,name,o){o=o||{};return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:3;background:#fff;border:6px solid ${o.on?'#1E9BA8':'#16223F'};border-radius:36px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-shadow:0 8px 0 rgba(22,34,63,.15)"><svg viewBox="0 0 100 100" style="width:58%;height:auto" fill="none" stroke="#2C4A85" stroke-width="6"><circle cx="50" cy="34" r="18"/><path d="M16 92c4-22 18-32 34-32s30 10 34 32"/></svg><div style="font:700 56px Fredoka,system-ui,sans-serif;color:#16223F">${T(name)}</div></div>`;}
// A name chip under the header (slide 1).
const nameChip=(t,x,y,on)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:translateX(-50%);z-index:4;padding:6px 26px;border-radius:99px;background:${on?'#16223F':'#fff'};color:${on?'#fff':'#16223F'};border:4px solid #16223F;font:700 36px Fredoka,system-ui,sans-serif">${T(t)}</div>`;
// The line a character is saying, with {c} filled in.
function litC(c,x,y,o){const k=S.last[c];if(!k)return '';return bbLit(k,x,y,Object.assign({t:lineText(c,k),tx:80},o||{}));}
function litCR(c,y,o){const k=S.last[c];if(!k)return '';return bbLitR(k,y,Object.assign({t:lineText(c,k)},o||{}));}
// A text card (no picture), e.g. "Hi!" / "Hello!".
const tcard=(t,x,y,w,h,o)=>{o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.ok?'<div class="tick">✓</div>':''}<div style="font:700 ${o.fs||72}px Fredoka,system-ui,sans-serif;color:#16223F;text-align:center;line-height:1.1;padding:0 ${o.ok?48:16}px 0 16px">${o.html||T(t)}</div></div>`;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
