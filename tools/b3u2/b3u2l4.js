// SEARCH: An interactive online English lesson for young children (Book 3): review town places and actions with they, Where are they? They're at the ___. They're ___ing., I'm ___ing., a busy town, a Scene Reporter game where each card opens only after the child reports where the friends are and what they are doing, a live town report chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 2 Lesson 4 "A Busy Town" (Jaypee's manuscript "What Are They Doing?", 2026-12-19). "What are they doing? They're ___ing." and "What are you doing? I'm ___ing." were taught in Book 2 Unit 5 Lessons 1-2, so they are review here; the new step is "Where are they? They're at the ___."
const PA=(b,k)=>({comp:[[b,0,0,125],['a_'+k,75,75,125]]}),P2=(a,b,pl,k)=>({f:[[a,'happy'],[b,'happy']],p:PA(pl,k)});
const SP={id:'b3u2l4',title:"A Busy Town",num:4,
 goal:"Where are they? / They're at the library. They're borrowing books.",frames:["Where are they?","They're at the ___.","They're ___ing.","I'm ___ing."],
 words:[{k:'library',p:PA('library','borrow')},{k:'supermarket',p:PA('supermarket','groceries')},{k:'post office',p:PA('post office','mail')},{k:'movie theater',p:PA('movie theater','movie')},{k:'department store',p:PA('department store','shop')}],
 s1:{line:'A busy town! Where are the friends?',bub:[['isla','Hello!',60,190],['leo','Look!',1350,190]],
  draw:add=>{add(prop('library',80,140,420)+figB('isla',150,330,{bot:800})+figB('zoe',330,330,{bot:800}));add(prop('supermarket',1100,140,420)+figB('alex',1130,330,{bot:800})+figB('leo',1320,330,{bot:800}));add(prop('post office',640,200,320));}},
 dia:{line:"Where are they? They're at the library.",fs:30,panels:[
  {pic:P2('isla','zoe','library','borrow'),lines:[['alex','Where are they?'],['leo',"They're at the library."],['leo',"They're borrowing books."]]},
  {pic:P2('alex','leo','supermarket','groceries'),lines:[['zoe','Where are they?'],['isla',"They're at the supermarket."],['isla',"They're buying groceries."]]}]},
 prac:{line:'Where are they? What are they doing?',h:470,items:[{p:P2('isla','alex','post office','mail')},{p:P2('leo','zoe','movie theater','movie')},{p:P2('zoe','alex','department store','shop')}],pills:["They're at the ___.","They're ___ing."]},
 game:{name:'Scene Reporter',line:'Scene Reporter! Say it, then tap.',ask:'Where are they? What are they doing?',done:'Great town report!',w:360,h:470,fs:24,
  rounds:[['isla','leo','post office','mail',"They're at the post office. They're mailing letters."],['alex','zoe','movie theater','movie',"They're at the movie theater. They're watching a movie."],['leo','isla','supermarket','groceries',"They're at the supermarket. They're buying groceries."],['zoe','alex','library','borrow',"They're at the library. They're borrowing books."]].map(([a,b,pl,k,say])=>({name:`${CH[a].name} + ${CH[b].name}`,
   before:{f:[[a,'happy'],[b,'happy']],p:pl},after:{f:[[a,'excited'],[b,'excited']],p:'a_'+k},say,lab:pl}))},
 talk:{line:'Live town report! Where are they?',max:1,draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:440}),strip:["They're at the ___.","They're ___ing.","I'm ___ing."],
  items:[{k:'lib',t:'library',p:P2('isla','zoe','library','borrow')},{k:'sup',t:'supermarket',p:P2('alex','leo','supermarket','groceries')},{k:'post',t:'post office',p:P2('leo','isla','post office','mail')},{k:'mov',t:'movie theater',p:P2('zoe','alex','movie theater','movie')}],replies:[['zoe','What are you doing?'],['leo','Cool!']]},
 recap:{ask:'Where are they? What are they doing? Now you: what are you doing?',pills:["They're at the ___.","They're ___ing."],badges:["They're at the ___.","They're ___ing.","I'm ___ing."]},
 skills:['Asks "Where are they?"','Says "They\'re at the ___."','Says "They\'re ___ing."','Answers "What are you doing?" in role: "I\'m ___ing."'],
 notes:{1:{say:'Ask: "Where are the friends? What are they doing?" Point to each group.',does:'Names a place or a friend.'},
  2:{say:'Point and say each place with "at the": "at the library". The child says it after you. Then: "What can they do at the library?"',goal:'at the library, supermarket, post office, movie theater, department store'},
  4:{say:'Point to each card: "Where are they?" ("They\'re at the post office.") "What are they doing?" ("They\'re mailing letters.")'},
  5:{say:'"Where are they? What are they doing?" The child says one or both sentences, then taps. The card shows the action.'},
  6:{say:'The child taps a picture and reports: "They\'re at the library. They\'re borrowing books." Then you ask: "You are in the picture. What are you doing?" ("I\'m borrowing books.")',tips:['One sentence is a good start.']}},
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
