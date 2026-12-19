// SEARCH: An interactive online English lesson for young children (Book 3): town actions shop, watch a movie, borrow books, mail letters, buy groceries, What is he doing? He's ___ing. What is she doing? She's ___ing., the friends around town, a Town Reporter game where each card opens only after the child says what he or she is doing, a guess-the-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 2 Lesson 2 "What Is He or She Doing?" (Jaypee's manuscript, 2026-12-19). Boys = Alex, Leo (he). Girls = Isla, Zoe (she).
const AC=(c,k,e)=>({f:[[c,e||'happy']],p:'a_'+k});
const SP={id:'b3u2l2',title:"What Is He or She Doing?",num:2,
 goal:"What is he doing? / He's buying groceries.",frames:["What is he doing?","He's ___ing.","What is she doing?","She's ___ing."],
 words:[{k:'shop',p:'a_shop'},{k:'watch a movie',p:'a_movie'},{k:'borrow books',p:'a_borrow'},{k:'mail letters',p:'a_mail'},{k:'buy groceries',p:'a_groceries'}],
 s1:{line:"What's happening around town?",bub:[['isla','Look!',150,200],['leo','Hi!',1250,200]],
  draw:add=>{[['library','isla'],['post office','alex'],['supermarket','leo'],['movie theater','zoe']].forEach(([b,c],i)=>add(prop(b,30+i*395,170,330)+figB(c,140+i*395,360,{bot:800})));}},
 dia:{line:"What is he doing? He's buying groceries.",panels:[
  {pic:AC('alex','groceries'),lines:[['isla','What is he doing?'],['leo',"He's buying groceries."]]},
  {pic:AC('zoe','borrow'),lines:[['alex','What is she doing?'],['isla',"She's borrowing books."]]}]},
 prac:{line:'What is he doing? What is she doing?',items:[{p:AC('leo','mail')},{p:AC('isla','shop')},{p:AC('alex','movie')}],pills:["He's ___ing.","She's ___ing."]},
 game:{name:'Town Reporter',line:'Town Reporter! Say it, then tap.',ask:'What is he doing? What is she doing?',done:'Great report!',w:360,fs:24,
  rounds:[['leo','mail','post office',"He's mailing letters."],['isla','movie','movie theater',"She's watching a movie."],['alex','shop','department store',"He's shopping."],['zoe','groceries','supermarket',"She's buying groceries."]].map(([c,k,b,say])=>({c,name:CH[c].name,
   before:AC(c,k),after:{f:[[c,'excited']],p:b},say,lab:say}))},
 talk:{line:'Tell me about one friend. Who is it?',max:1,draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:440}),strip:["He's ___ing.","She's ___ing.","What is he doing?"],
  items:[{k:'isla',t:'Isla',p:AC('isla','borrow')},{k:'alex',t:'Alex',p:AC('alex','mail')},{k:'leo',t:'Leo',p:AC('leo','shop')},{k:'zoe',t:'Zoe',p:AC('zoe','movie')}],replies:[['zoe','Yes!'],['leo','Cool!']]},
 recap:{ask:'Point to a friend. What is he doing? What is she doing?',pills:["He's ___ing.","She's ___ing."],badges:['5 town actions',"He's ___ing.","She's ___ing."]},
 skills:['Names at least three town actions','Asks "What is he / she doing?"','Says "He\'s ___ing." / "She\'s ___ing."','Uses he for boys and she for girls'],
 notes:{1:{say:'Ask: "What can you see? Where are the friends?" Point to each place.',does:'Names a place or an action.'},
  2:{say:'Point and say each action: "borrow books" (at the library), "mail letters" (at the post office). The child says it after you.'},
  4:{say:'Point to each friend: "What is he doing?" The child: "He\'s mailing letters." Alex and Leo = he, Isla and Zoe = she.'},
  5:{say:'"What is he doing?" The child says "He\'s ___ing." and only then taps. The card shows where the friend is.'},
  6:{say:'The child looks at one friend (without pointing) and says what he or she is doing: "She\'s watching a movie." You guess and tap the card. Then swap.',tips:['Tap the card you guess. The child says "Yes!" or "No!".']}},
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
