// SEARCH: An interactive online English lesson for children (Book 4): retelling at the beginning, later, in the end, remember, favorite moment, photo album, At the beginning, we decorated. Later, we watched the parade. In the end, we saw the fireworks. The best part was the music., a Memory Reporter game where each card opens only after the child retells, a recap-the-day chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 7 Lesson 4 "Let's Share Our Memories" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). first, next, after that, finally are already taught in Book 4 Unit 2, so they are review; new: at the beginning, later, in the end, remember, favorite moment, photo album.
const SP={id:'b4u7l4',title:"Let's Share Our Memories",num:4,
 goal:"At the beginning, we ___. In the end, ___.",frames:["At the beginning, ___.","Later, ___.","In the end, ___.","The best part was ___."],
 words:[{k:'at the beginning'},{k:'later'},{k:'in the end'},{k:'remember'},{k:'favorite moment'},{k:'photo album'}],review:[{k:'first'},{k:'next'},{k:'after that'},{k:'finally'}],
 s1:{line:'Our photo album! Do you remember?',bub:[['leo','Do you remember the festival?',300,170],['isla','Yes! It was amazing!',1040,170]],
  draw:add=>{add(prop('photo album',330,270,300)+prop('remember',650,270,300)+prop('favorite moment',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'At the beginning, later, in the end',ph:300,fs:30,panels:[
  {pic:{f:[['isla','happy']],p:{comp:[['decorate',0,0,100],['parade',100,0,100]]}},lines:[['isla','At the beginning, we decorated.'],['isla','Later, we watched the parade.']]},
  {pic:{f:[['isla','excited'],['leo','happy']],p:'fireworks'},lines:[['isla','In the end, we saw the fireworks.'],['leo','The best part was the music!']]}]},
 prac:{line:'Put the day in order! Say it.',h:450,items:[{p:'blow up balloons',t:'At the beginning'},{p:'parade',t:'Later'},{p:'fireworks',t:'In the end'}],pills:["At the beginning, we ___.","Later, we ___. In the end, we ___."]},
 game:{name:'Memory Reporter',line:'Say the sentence, then tap.',ask:'What happened next?',done:'Great memories!',w:270,h:460,fs:17,
  rounds:[['zoe','at the beginning','At the beginning, we made a banner.'],['alex','later','Later, we ate cake.'],['leo','parade','After that, we watched the parade.'],['isla','in the end','In the end, we saw the fireworks.'],['zoe','favorite moment','My favorite moment was the music.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Retell the special day! Pick three photos.',max:3,strip:["At the beginning, we ___.","Later, we ___.","In the end, we ___."],replies:[['alex','What was the best part?'],['zoe','I remember! It was fun!']],
  items:[{k:'make a banner',t:'made a banner'},{k:'blow up balloons',t:'blew up balloons'},{k:'parade',t:'watched a parade'},{k:'music',t:'listened to music'},{k:'cake',t:'ate cake'},{k:'fireworks',t:'saw the fireworks'},{k:'family day',t:'met our family'}]},
 recap:{ask:'Tell me about a special day!',items:['at the beginning','later','in the end','remember','favorite moment','photo album'],pills:["At the beginning, ___. In the end, ___."],badges:['at the beginning, later, in the end','remember, favorite moment']},
 skills:['Says at the beginning, later, in the end','Says "Do you remember?"','Retells a day in order','Says "The best part was ___." and answers a follow-up'],
 notes:{1:{say:'Ask: "Do you remember the festival?" Point to the album.',does:'Says "yes" or a word from the pictures.'},
  2:{say:'Point along the line: beginning, later, end. The small cards are old order words (first, next, after that, finally).',goal:'at the beginning, later, in the end, remember, favorite moment, photo album'},
  4:{say:'Point to the pictures in order. The child retells the day.'},
  5:{say:'The child says the sentence for the card, then taps. Try without reading.'},
  6:{say:'The child picks three photos and retells the day in order, ending with the best part. Ask one follow-up question.',tips:['Help with the order words only.']}},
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
