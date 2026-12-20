// SEARCH: An interactive online English lesson for children (Book 4): talent show words talent, practice, show, team, stage, costume, What's your talent? I can juggle. How often do you practice? I practice every day. Would you like to join us?, a Talent Show game where each card opens only after the child speaks, a join-the-show chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 1 Lesson 4 "Let's Share Our Talents!" (Jaypee's Book 4 manuscript, 2026-12-20). "together" (Book 1/2) and "favorite" (Book 2) are taught already, so stage and costume replace them. "I can sing" -> "I can juggle" (sing is Book 2).
const SP={id:'b4u1l4',title:"Let's Share Our Talents!",num:4,
 goal:"What's your talent? / I can juggle. / How often do you practice?",frames:["What's your talent?","I can ___.","How often do you practice?","I practice ___.","Would you like to join us?"],
 words:[{k:'talent'},{k:'practice'},{k:'show'},{k:'team',p:{f:[['isla','happy'],['alex','happy'],['leo','happy'],['zoe','happy']]}},{k:'stage'},{k:'costume'}],
 s1:{line:'The talent show is coming! Who wants to join?',bub:[['zoe',"What's your talent?",300,170],['alex','I can juggle!',1150,170]],
  draw:add=>{add(prop('show',330,270,300)+prop('stage',650,270,300)+prop('juggle',970,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:"What's your talent?",panels:[
  {pic:{f:[['zoe','happy'],['alex','excited']],p:'juggle'},lines:[['zoe',"What's your talent?"],['alex','I can juggle.']]},
  {pic:{f:[['zoe','happy'],['alex','happy']],p:'practice'},lines:[['zoe','How often do you practice?'],['alex','I practice every day.'],['zoe','Would you like to join us?']]}]},
 prac:{line:'You are in the show! Say your talent.',h:450,items:[{p:'play the guitar'},{p:'do magic tricks'},{p:'play the drums'}],pills:["I can ___.","I practice every day. / on weekends."]},
 game:{name:'Talent Show',line:'Ask the question, then tap.',ask:"What's your talent?",done:'What a show!',w:350,h:460,fs:24,
  rounds:[['isla','play the piano'],['leo','do magic tricks'],['zoe','play the guitar'],['alex','juggle']].map(([c,k])=>({name:c,before:{f:[[c,'happy']],p:'q'},after:{f:[[c,'excited']],p:k},say:"What's your talent?",lab:"What's your talent?",reply:`I can ${k}!`,rc:c}))},
 talk:{line:'Join the show! What is your talent?',max:1,strip:["I can ___.","I practice ___.","Would you like to join us?"],replies:[['zoe','Would you like to join us?'],['alex','Cool! How often do you practice?']],
  items:[{k:'skate'},{k:'cook',p:'make food'},{k:'play the piano'},{k:'speak English'},{k:'juggle'},{k:'play the drums'},{k:'do magic tricks'},{k:'play the guitar'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:340})},
 recap:{ask:"What's your talent?",items:['talent','practice','show','team','stage','costume'],pills:["I can ___. I practice ___."],badges:['talent, practice, show','team, stage, costume']},
 skills:['Says talent, practice, show, team, stage, costume','Asks "What\'s your talent?"','Says "I can ___." and "I practice ___."','Invites: "Would you like to join us?"'],
 notes:{1:{say:'Ask: "What\'s your talent?" Point to the stage.',does:'Says a talent word or "I can ___."'},
  2:{say:'Say each word and point. The child says it after you. Team = the four friends together.',goal:'talent, practice, show, team, stage, costume'},
  4:{say:'Point: "What\'s your talent?" ("I can play the guitar.") Then: "How often do you practice?"'},
  5:{say:'The child asks "What\'s your talent?", then taps. The friend answers. Then the child asks one more: "How often do you practice?"'},
  6:{say:'Real little chat: ask "What\'s your talent?" The child answers and says how often they practice. Then the child invites you: "Would you like to join us?"',tips:['Any talent is fine, real or pretend.']}},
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
