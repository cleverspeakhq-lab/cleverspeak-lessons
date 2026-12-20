/* =================== SHARED DATA (Book 5: the comic crew MJ, Mark, Nell, June, Lucy; copy of tools/u2/prelude.js with the new cast) =================== */
const A='../shared/b5/'; // Book 5 crew art, cut from Jaypee's model sheets (2026-12-19)
const EXPR_DIR='../shared/b5/heads/'; // head close-ups cut from the model sheets: <c>_<expression>.png
const FACES=['happy','sad','tired','excited','surprised','ok'];
// Character rigs. Units are the source image pixels. fx = feet centre x, bot = feet y, s = scale to match base pose.
const CH={
  mj:{name:'MJ',H:1026,hf:1,thumb:'mj_thumb',base:{src:'mj_stand',w:339,h:1026,fx:169.5,bot:1026,s:1},poses:{},busts:[],voice:{pitch:1.15,rate:.95,want:/female|samantha|jenny|aria|zira|ava|allison|susan/i,lang:/en-US/i}},
  mark:{name:'Mark',H:1044,hf:1,thumb:'mark_thumb',base:{src:'mark_stand',w:327,h:1044,fx:163.5,bot:1044,s:1},poses:{},busts:[],voice:{pitch:0.95,rate:.95,want:/male|david|guy|ryan|daniel|alex|fred|christopher|eric/i,lang:/en-US/i}},
  nell:{name:'Nell',H:1035,hf:1,thumb:'nell_thumb',base:{src:'nell_stand',w:324,h:1035,fx:162.0,bot:1035,s:1},poses:{},busts:[],voice:{pitch:1.0,rate:.95,want:/female|samantha|jenny|aria|zira|ava|allison|susan/i,lang:/en-US/i}},
  june:{name:'June',H:975,hf:1,thumb:'june_thumb',base:{src:'june_stand',w:303,h:975,fx:151.5,bot:975,s:1},poses:{},busts:[],voice:{pitch:1.05,rate:.95,want:/male|david|guy|ryan|daniel|alex|fred|christopher|eric/i,lang:/en-US/i}},
  lucy:{name:'Lucy',H:1020,hf:1,thumb:'lucy_thumb',base:{src:'lucy_stand',w:315,h:1020,fx:157.5,bot:1020,s:1},poses:{},busts:[],voice:{pitch:1.2,rate:.95,want:/female|samantha|jenny|aria|zira|ava|allison|susan/i,lang:/en-US/i}},
  narr:{name:'Narrator',narr:true,voice:{pitch:1.05,rate:.9,want:/female|samantha|jenny|aria|zira|google us|ava|allison|susan/i,lang:/en-US/i}},
};
const ORDER=['mj','mark','nell','june','lucy'];
// Paint colours. Solid, no gradients. White always has an outline.
const COL={red:'#E53935',yellow:'#FFD21F',blue:'#1E6FD9',white:'#FFFFFF',black:'#1A1A1A',green:'#2EA44F',purple:'#8E44AD',orange:'#FF8C1A',pink:'#FF8FB8',gray:'#8C8C8C',brown:'#8B5A2B'};
const CORE=['red','yellow','blue','white','black'],MORE=['green','purple','orange','pink','gray','brown'];
const LIGHT=['white','yellow','pink'];
const W=k=>CSObj.word(k),AN=k=>CSObj.a(k);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function T(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;};
const shuffle2=(a,b)=>Math.random()<.5?[a,b]:[b,a];
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
