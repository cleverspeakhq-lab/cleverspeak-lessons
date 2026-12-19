// SEARCH: An interactive online English lesson for young children (Book 3): workers cashier, librarian, postal worker, salesperson, server, vet, Who works at the ___? A ___ works at the ___., town workplaces, a Who Works Here? game where each worker appears only after the child says who works at the place, a find-the-right-worker chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 3 Lesson 1 "Who Works Here?" (Jaypee's manuscript, 2026-12-19). Workplaces from Unit 2 are review; restaurant and animal hospital are support words.
const WP={cashier:'supermarket',librarian:'library','postal worker':'post office',salesperson:'department store',server:'restaurant',vet:'animal hospital'};
const PW=(w,o)=>({comp:[[WP[w],0,20,110],[o?w:w+'_p',92,40,108]]});
const SP={id:'b3u3l1',title:"Who Works Here?",num:1,
 goal:"Who works at the library? / A librarian works at the library.",frames:["Who works at the ___?","A ___ works at the ___."],
 words:Object.keys(WP).map(k=>({k})),review:[{k:'restaurant'},{k:'animal hospital'}],
 s1:{line:'People who help us! Who can you see?',
  draw:add=>{Object.keys(WP).forEach((w,i)=>add(prop(WP[w],40+i*258,140,230)+prop(w+'_p',60+i*258,400,200)));}},
 dia:{line:'A librarian works at the library.',fs:30,panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:PW('librarian'),pr:.44},lines:[['isla','Who works at the library?'],['alex','A librarian works at the library.','excited']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:PW('cashier'),pr:.44},lines:[['zoe','Who works at the supermarket?'],['leo','A cashier works at the supermarket.','excited']]}]},
 prac:{line:'Look at the place. Who works there?',items:[{p:{comp:[['post office',45,0,110],['postal worker',0,100,96],['vet',104,100,96]]}},{p:{comp:[['restaurant',45,0,110],['librarian',0,100,96],['server',104,100,96]]}},{p:{comp:[['department store',45,0,110],['salesperson',0,100,96],['cashier',104,100,96]]}}],pills:["Who works at the ___?","A ___ works at the ___."]},
 game:{name:'Who Works Here?',line:'Who Works Here? Say it, then tap.',ask:'Who works here?',done:'You know every worker!',w:360,fs:26,
  rounds:['postal worker','vet','salesperson','server'].map(w=>({name:WP[w],before:{comp:[[WP[w],30,10,140],['q',130,120,64]]},after:PW(w,1),say:`A ${w} works at the ${WP[w]}.`,lab:w}))},
 talk:{line:'I need help! Who works there?',max:1,strip:["Who works there?","A ___ works at the ___."],replies:[['leo','Thank you!'],['zoe','Who works there?']],
  items:Object.keys(WP).map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Name two workers. Where do they work?',pills:["Who works at the ___?","A ___ works at the ___."],badges:['6 workers','A ___ works at the ___.']},
 skills:['Names at least four workers','Asks "Who works at the ___?"','Says "A ___ works at the ___."'],
 notes:{1:{say:'Ask: "Who can you see? Where do they work?" Point to each place and person.',does:'Names a place or a worker.'},
  2:{say:'Point and say each worker. The small picture shows what they work with. Restaurant and animal hospital are new places: just say them.'},
  4:{say:'Point to the place: "Who works at the post office?" The child chooses one of the two workers and says the full sentence.'},
  5:{say:'Point to the place: "Who works here?" The child says "A vet works at the animal hospital." and only then taps.'},
  6:{say:'You need help: "I want to borrow a book. Who works there?" ("A librarian works at the library.") Tap the worker. Then "I want to mail a letter."',tips:['Pretend tasks only.']}},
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
