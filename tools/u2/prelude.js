/* =================== SHARED DATA (Unit 2) =================== */
const A='../b1u1l1/assets/'; // character art, shared with Lesson 1
const EXPR_DIR='../shared/expressions/'; // full-body faces for every character (temporary, see FUTURE-ASSETS.md)
const FACES=['happy','sad','tired','excited','surprised','ok'];
// Character rigs. Units are the source image pixels. fx = feet centre x, bot = feet y, s = scale to match base pose.
const CH={
  isla:{name:'Isla',H:302,hf:.94,thumb:'isla_happy',
    base:{rig:true,w:205,h:356,fx:114.4,bot:329,s:1},
    poses:{wave:{src:'isla_wave',w:208,h:353,fx:109.2,bot:352,s:.8608,label:'Wave'},point:{src:'isla_point',w:229,h:355,fx:109.5,bot:352,s:.8608,label:'Point'},
      art:{src:'isla_art',w:171,h:299,fx:90,bot:296,s:1.03,label:'Art supplies'},paint:{src:'isla_paint',w:221,h:294,fx:86,bot:291,s:1.045,label:'Painting'}},
    busts:FACES,voice:{pitch:1.35,rate:.85,want:/female|libby|sonia|serena|kate|martha|amy|samantha|karen|zira|aria|jenny/i,lang:/en-GB/i}},
  alex:{name:'Alex',H:816,hf:1,thumb:'alex_front',
    base:{src:'alex_front',w:556,h:820,fx:286.6,bot:817,s:1},poses:{},busts:FACES,
    voice:{pitch:1.25,rate:.95,want:/male|david|guy|ryan|daniel|alex|fred|mark|christopher|eric/i,lang:/en-(US|CA)/i}},
  leo:{name:'Leo',H:817,hf:1,thumb:'leo_front',
    base:{src:'leo_front',w:508,h:820,fx:278.4,bot:818,s:1},
    poses:{book:{src:'leo_book',w:518,h:820,fx:261.9,bot:813,s:1,label:'Book pose'}},busts:FACES,
    voice:{pitch:1.0,rate:.82,want:/male|ryan|george|daniel|thomas|oliver|arthur|guy/i,lang:/en-GB/i}},
  zoe:{name:'Zoe',H:365,hf:1,thumb:'zoe_happy',
    base:{src:'zoe_front',w:185,h:373,fx:99.8,bot:368,s:1},
    poses:{wave:{src:'zoe_wave',w:200,h:335,fx:88.3,bot:328,s:1,label:'Wave'}},
    busts:FACES,voice:{pitch:1.5,rate:.92,want:/female|libby|sonia|serena|samantha|zira|aria|jenny|kate|hazel|susan/i,lang:/en-(GB|US)/i}},
  // Word and story audio: an American English voice with no character on screen.
  narr:{name:'Narrator',narr:true,voice:{pitch:1.05,rate:.88,want:/female|samantha|jenny|aria|zira|google us|ava|allison|susan/i,lang:/en-US/i}},
};
const ORDER=['isla','alex','leo','zoe'];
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
