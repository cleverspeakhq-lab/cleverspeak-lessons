// SEARCH: An interactive online English lesson for young children (Book 3): comparing pretend people, taller and shorter, Who is taller? Mark is taller than June. June is shorter., a Who Is Taller? game where each card opens only after the child says the sentence, a compare-a-pair chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 5 Lesson 2 "Comparing People" (Jaypee's manuscript, 2026-12-19). Only made-up park people are compared, never real students.
const PARK=a=>bbRoom(a,'#D6F0FF','#A8DC84');
const PR=(a,b,s)=>({html:()=>B3B.pair(a,b,s)});
const SP={id:'b3u5l2',title:"Comparing People",num:2,
 goal:"Mark is taller than June.",frames:["Who is taller?","___ is taller than ___.","___ is shorter than ___."],
 words:[{k:'taller',p:PR('Mark','June','a')},{k:'shorter',p:PR('Mark','June','b')}],review:[{k:'tall'},{k:'short'},{k:'old'},{k:'young'}],
 bg:PARK,
 s1:{line:'Mark and June. Who is taller?',bub:[['leo','Who is taller?',250,170],['zoe','Mark is!',1350,170]],bg:PARK,
  draw:add=>{add(`<div style="position:absolute;left:450px;top:170px;width:700px;height:520px">${B3B.pair('Mark','June').replace('<svg','<svg width="700" height="520"')}</div>`);
   add(figB('leo',60,400,{bot:690}));add(figB('zoe',1340,400,{bot:690}));}},
 dia:{line:"Mark is taller. June is shorter.",panels:[
  {pic:{f:[['leo','happy'],['zoe','happy']],p:PR('Mark','June','a')},lines:[['leo','Who is taller, Mark or June?'],['zoe','Mark is taller.']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:PR('Mark','June','b')},lines:[['leo','Who is shorter?'],['zoe','June is shorter.']]}]},
 prac:{line:'Who is taller? Who is shorter?',h:450,items:[{p:PR('Tom','Amy')},{p:PR('Ben','Lucy')},{p:PR('Sam','Kim')}],pills:["___ is taller than ___.","___ is shorter than ___."]},
 game:{name:'Who Is Taller?',line:'Say the sentence, then tap.',ask:'Who is taller? Who is shorter?',done:'Great comparing!',w:350,h:460,fs:22,
  rounds:[['Amy','Tom','a',"Amy is taller than Tom."],['Ben','June','b',"June is shorter than Ben."],['Sam','Kim','b',"Kim is taller than Sam."],['Lucy','Mark','a',"Lucy is shorter than Mark."]].map(([a,b,s,say])=>({name:`${a} + ${b}`,before:PR(a,b),after:PR(a,b,s),say,lab:say}))},
 talk:{line:'Pick a pair. Who is taller?',max:1,strip:["___ is taller than ___.","Who's taller?"],replies:[['zoe','Yes! Good job!'],['leo','Who is shorter?']],
  items:[['Tom','Amy'],['Ben','Lucy'],['Sam','Kim'],['Mark','June']].map(([a,b])=>({k:a+'+'+b,t:a+' + '+b,p:PR(a,b)})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:360,nolab:1})},
 recap:{ask:'Point to a pair. Who is taller?',items:['taller','shorter'],pills:["___ is taller than ___.","___ is shorter than ___."],badges:['taller, shorter','Who is taller?']},
 skills:['Says taller and shorter','Answers "Who is taller?"','Says "___ is taller than ___."','Asks "Who\'s taller?"'],
 notes:{1:{say:'Point to Mark and June: "Who is taller?" A name is a good answer.',does:'Says a name or points.'},
  2:{say:'Hold one hand high and one low: "taller, shorter". The star shows who. The small cards are review.',goal:'taller, shorter'},
  4:{say:'Point to a pair: "Who is taller?" ("Amy is taller than Tom.") Then: "Who is shorter?"'},
  5:{say:'The child says the sentence for the pair, then taps. The star shows the answer.'},
  6:{say:'The child taps a pair and makes one comparison. If ready, the child asks you "Who\'s taller?"',tips:['Other forms (older, stronger) are optional.','Only compare the park people, never real children.']}},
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
