// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): school subjects English, art, math, music, I have ___. I like ___., the friends talk about their classes, a School Bag Reveal game where each class shows only after the child names it, a class chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 8 Lesson 1 "At School" (Jaypee's manuscript, 2026-12-19). "I have" and "I like" are review frames from Book 1 (Units 3 and 4) used with new words.
const SUBJ=['English','art','math','music'];
const BAGQ=k=>({comp:[['bag',20,20,160],[k,70,110,60],['q',140,0,56]]});
const SP={id:'b2u8l1',title:"At School",num:1,
 goal:'I have art. / I like music.',frames:['I have ___.','I like ___.'],
 words:SUBJ.map(k=>({k})),
 s1:{line:'What classes can you see?',bub:[['leo','Look!',60,220],['zoe','Cool!',1340,230]],
  draw:add=>{add(`<div style="position:absolute;left:430px;top:130px;width:740px;height:330px;background:#2E5E4E;border:10px solid #8B5A2B;border-radius:12px"></div>`);
   SUBJ.forEach((k,i)=>add(prop(k,455+i*178,170,165,{z:2})));add(figB('leo',140,450,{bot:740})+figB('zoe',1240,450,{bot:740}));}},
 dia:{line:'I have art. I like music.',panels:[
  {pic:{f:[['isla','happy']],p:'art'},lines:[['isla','I have art.'],['isla','I like art!','excited']]},
  {pic:{f:[['leo','happy']],p:'music'},lines:[['leo','I have music.'],['leo','I like music!','excited']]}]},
 prac:{line:'What class is it? Tell me!',items:[{p:{f:[['zoe','happy']],p:'math'}},{p:{f:[['alex','happy']],p:'English'}},{p:{f:[['isla','happy']],p:'music'}}],pills:['I have ___.','I like ___.']},
 game:{name:'School Bag Reveal',line:'School Bag Reveal! Say the class, then tap.',ask:'What class is in the bag?',done:'You know all the classes!',
  rounds:SUBJ.slice().reverse().map((k,i)=>({name:String(i+1),before:BAGQ(k),after:k,say:`I have ${k}.`}))},
 talk:{line:'Choose two classes. Which one do you like?',figs:['zoe','alex'],max:2,ch:240,strip:['I have ___.','I like ___.'],items:SUBJ.map(k=>({k})),replies:[['zoe','Me too!'],['alex','Cool!']]},
 recap:{ask:'Tell me one class. Which class do you like?',items:SUBJ,pills:['I have ___.','I like ___.'],badges:['English, art, math, music','I have / I like']},
 skills:['Says English, art, math, music','Says "I have ___."','Says "I like ___."'],
 notes:{1:{say:'Ask: "What classes can you see?" Point to the pictures on the board. Pointing and one word is fine.'},
  2:{say:'Point and say English, art, math, music. The child says them after you. Then mix: "Where is math?"'},
  5:{say:'"What class is in the bag?" The small picture in the bag is the clue. The child says "I have math." (or just "math") and only then taps.'},
  6:{say:'The child taps two classes for a pretend student and tells you: "I have art. I like music." Answer "Me too!" A reason is not needed.'}},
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
