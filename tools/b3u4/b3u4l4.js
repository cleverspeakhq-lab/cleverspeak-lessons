// SEARCH: An interactive online English lesson for young children (Book 3): countries and flags Japan, South Korea, Vietnam, Mexico, Brazil, Whose flag is this? It's ours. It's theirs. It's the flag of ___., a pretend class world display with two teams, a Flag Detective game where each card opens only after the child names the flag and the team, a build-our-display chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 4 Lesson 4 "Our Family, Our World" (Jaypee's manuscript, 2026-12-19). Neutral geography only. Two pretend teams: the ORANGE team (the child, Isla, Zoe) and the BLUE team (Alex, Leo). "It's the Japan flag" -> "It's the flag of Japan." (more natural).
const CTRY=['Japan','South Korea','Vietnam','Mexico','Brazil'];
function teamBoard(k,t,W,H){const col=B3.TEAM[t==='o'?'ours':'theirs'],who=t==='o'?['isla','zoe']:['alex','leo'],fs=Math.min(W,H)*.2;
  return `<div style="position:relative;width:${W}px;height:${H}px;background:${col};border:6px solid #1A1A1A;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-around">`+
   `<div style="width:${W*.8}px;height:${H*.55}px;background:#fff;border-radius:12px">${B2.svg('f_'+k)}</div>`+
   `<div style="display:flex;gap:6px;align-items:center">${who.map(c=>`<img src="${face(c,'happy')}" style="width:${fs}px;height:${fs}px;border-radius:50%;background:#fff;border:3px solid #1A1A1A;object-fit:cover">`).join('')}${t==='o'?`<div style="width:${fs}px;height:${fs}px;border-radius:50%;background:#FFC83D;border:3px solid #1A1A1A;font:700 ${fs*.32}px Fredoka,system-ui;display:flex;align-items:center;justify-content:center">You</div>`:''}</div></div>`;}
const TBD=(k,t)=>({html:(W,H)=>teamBoard(k,t,Math.min(W,H*1.2),H)});
const SP={id:'b3u4l4',title:"Our Family, Our World",num:4,
 goal:"Whose flag is this? / It's ours. / It's theirs.",frames:["Whose flag is this?","It's ours.","It's theirs.","It's the flag of ___."],
 words:CTRY.map(k=>({k})),review:[{k:'flag'},{k:'country'}],
 s1:{line:'Our world display! Two teams, five flags.',bub:[['isla','Look!',60,190],['alex','Cool!',1360,200]],
  draw:add=>{add(`<div style="position:absolute;left:330px;top:140px">${teamBoard('Japan','o',440,400)}</div><div style="position:absolute;left:830px;top:140px">${teamBoard('Brazil','b',440,400)}</div>`);
   add(figB('isla',60,440,{bot:780})+figB('alex',1310,440,{bot:780}));}},
 dia:{line:"Whose flag is this? It's ours.",panels:[
  {pic:{f:[['isla','happy'],['zoe','excited']],p:TBD('Japan','o'),pr:.42},lines:[['isla','Whose flag is this?'],['zoe',"It's ours! It's the flag of Japan.",'excited']]},
  {pic:{f:[['isla','happy'],['zoe','happy']],p:TBD('Brazil','b'),pr:.42},lines:[['isla','Whose flag is that?'],['zoe',"It's theirs. It's the flag of Brazil."]]}]},
 prac:{line:'You are on the orange team. Whose flag is it?',h:470,items:[{p:TBD('Vietnam','o')},{p:TBD('Mexico','b')},{p:TBD('South Korea','o')}],pills:["It's ours. / It's theirs.","It's the flag of ___."]},
 game:{name:'Flag Detective',line:'Flag Detective! Say it, then tap.',ask:'Which country? Whose flag is this?',done:'Our world display is ready!',w:360,h:470,fs:24,
  rounds:[['Mexico','o'],['Japan','b'],['South Korea','b'],['Vietnam','o']].map(([k,t])=>({name:k,before:TBD(k,t),say:`It's ${t==='o'?'ours':'theirs'}. It's the flag of ${k}.`,lab:`${t==='o'?'ours':'theirs'}: ${k}`}))},
 talk:{line:'Build our display! Pick flags for our team.',max:3,strip:["Whose flag is this?","It's ours.","It's theirs."],replies:[['isla',"It's ours!"],['alex',"It's theirs!"]],
  items:CTRY.map(k=>({k})),ch:240},
 recap:{ask:'Name two flags. Whose flag is it?',items:CTRY,pills:["It's the flag of ___.","It's ours. / It's theirs."],badges:['5 countries','ours, theirs']},
 skills:['Names at least three of the five countries','Says "It\'s the flag of ___."','Says "It\'s ours." for the orange team','Says "It\'s theirs." for the blue team'],
 notes:{1:{say:'Ask: "What can you see? Which flags do you know?" The child is on the orange team with Isla and Zoe.',does:'Names a country or a colour.'},
  2:{say:'Point and say each country. Flag and country are support words.',goal:'Japan, South Korea, Vietnam, Mexico, Brazil'},
  3:{say:'Ours = the orange team (we). Theirs = the blue team (Alex and Leo).'},
  4:{say:'Point to a board: "Whose flag is this?" ("It\'s ours." / "It\'s theirs.") "Which country?" ("It\'s the flag of Mexico.")'},
  5:{say:'Point to the board: "Whose flag is this?" The child answers with ours or theirs and the country, then taps.'},
  6:{say:'The child taps up to three flags for the orange team. You ask "Whose flag is this?" about any flag: picked ones are "ours", the rest "theirs".',tips:['Geography only. Never ask about the child\'s own nationality.']}},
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
