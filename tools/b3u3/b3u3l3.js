// SEARCH: An interactive online English lesson for young children (Book 3): shop items umbrella, cap, watch, wallet, prices in dollars up to 12, How much is the ___? It's ___ dollars. Here you are. Thank you., a small shop, a Price Detective game where each price card opens only after the child says the price, a buy-one-thing chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 3 Lesson 3 "How Much Is It?" (Jaypee's manuscript, 2026-12-19). book/ball/hat/bag -> umbrella/cap/watch/wallet (all four were taught in Books 1-2). Prices 1-12 only (13-20 not taught yet).
const PR=(k,n)=>({html:(W,H)=>{const s=Math.min(W,H);return `<div style="width:${s}px;height:${s}px">${B3.priced(k,n)}</div>`;}});
const PRICE={umbrella:9,cap:6,watch:12,wallet:8};
const SP={id:'b3u3l3',title:"How Much Is It?",num:3,
 goal:"How much is the cap? / It's six dollars.",frames:["How much is the ___?","It's ___ dollars.","Here you are.","Thank you."],
 words:Object.keys(PRICE).map(k=>({k})),review:[3,7,10,12].map(n=>({k:'$'+n,t:['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]})),
 s1:{line:'At the shop! What can you buy?',bub:[['isla','Excuse me!',90,200],['leo','Hello!',1330,210]],
  draw:add=>{add(`<div style="position:absolute;left:420px;top:150px;width:760px;height:300px;background:#C98B4E;border:6px solid #1A1A1A;border-radius:12px"></div>`);
   Object.keys(PRICE).forEach((k,i)=>add(`<div style="position:absolute;left:${440+i*185}px;top:160px;width:180px;height:180px">${B3.priced(k,PRICE[k])}</div>`));
   add(figB('isla',90,440,{bot:780})+figB('leo',1300,440,{bot:780}));counter(add,420,560,760);}},
 dia:{line:'How much is the watch? It\'s twelve dollars.',panels:[
  {pic:{f:[['isla','happy'],['leo','happy']],p:PR('watch',12)},lines:[['isla','Excuse me. How much is the watch?'],['leo',"It's twelve dollars."],['isla','Here you are.'],['leo','Thank you!','excited']]},
  {pic:{f:[['zoe','happy'],['alex','happy']],p:PR('cap',6)},lines:[['zoe','How much is the cap?'],['alex',"It's six dollars."]]}]},
 prac:{line:'Look at the price. How much is it?',items:[{p:PR('wallet',8)},{p:PR('umbrella',9)},{p:PR('cap',5)}],pills:["How much is the ___?","It's ___ dollars."]},
 game:{name:'Price Detective',line:'Price Detective! Say the price, then tap.',ask:'How much is the ___?',done:'Every price found!',w:360,fs:26,
  rounds:[['umbrella',11],['wallet',4],['watch',10],['cap',7]].map(([k,n])=>({name:k,before:PR(k,n),say:`It's ${['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]} dollars.`,lab:`$${n}`}))},
 talk:{line:'Buy one thing! How much is it?',max:1,strip:["How much is the ___?","It's ___ dollars.","Here you are."],replies:[['leo','Here you are.'],['leo','Thank you!']],
  items:Object.keys(PRICE).map(k=>({k,p:PR(k,PRICE[k])})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:440})},
 recap:{ask:'Point to a thing. How much is it?',items:Object.keys(PRICE),pills:["How much is the ___?","It's ___ dollars."],badges:['umbrella, cap, watch, wallet',"It's ___ dollars."]},
 skills:['Names the four shop things','Asks "How much is the ___?"','Says a price: "It\'s ___ dollars."','Uses "Here you are." / "Thank you."'],
 notes:{1:{say:'Ask: "What can you see? What can you buy?" Point to the things and the price tags.',does:'Names a thing or a number.'},
  2:{say:'Point and say each thing. Then read the small price tags together: "three dollars".',goal:'umbrella, cap, watch, wallet'},
  4:{say:'Point to each card: "How much is the wallet?" The child reads the tag: "It\'s eight dollars."'},
  5:{say:'"How much is the umbrella?" The child reads the price and says it, then taps.'},
  6:{say:'You are the salesperson. The child chooses one thing, asks the price, and pays: "Here you are." You: "Thank you!" Then swap.',tips:['Pretend money only.']}},
};
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,CAST,FACE0,STATE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=b2xMake(SP);
function recapStage(add){b2xRecap(SP,add);}
function renderSlide(n,add){b2xRender(SP,n,add);}
function bbQ(){return b2xQ(SP);}
function afterRender(n){bbAfter(n);}
function onAct(a){b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
