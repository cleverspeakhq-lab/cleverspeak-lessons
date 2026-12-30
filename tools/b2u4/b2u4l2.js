// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): clothes jacket, socks, sneakers and review clothes, He's wearing ___. She's wearing ___., the friends look at costume day pictures, a Clothes Clue game where each friend's outfit shows only after the child describes it, a describe-a-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 4 Lesson 2 "What Is He Wearing?" (Jaypee's manuscript, 2026-12-19).
const SP={id:'b2u4l2',title:"What Is He Wearing?",num:2,
 goal:"He's wearing ___. / She's wearing ___.",frames:["He's wearing ___.","She's wearing ___."],
 words:[{k:'jacket',t:'a jacket'},{k:'socks'},{k:'sneakers'}],review:[{k:'T-shirt',t:'a T-shirt'},{k:'hoodie',t:'a hoodie'},{k:'pants'},{k:'shorts'},{k:'skirt',t:'a skirt'},{k:'overalls'}],
 s1:{line:'Costume day! What can you see?',bub:[['zoe','Look at the pictures!',40,200,150],['isla','Wow!',1380,250]],
  draw:add=>{[[{f:[['leo','excited']],p:'jacket'}],[{f:[['zoe','happy']],p:'dress'}],[{f:[['alex','happy']],p:'hat'}]].forEach(([s],i)=>add(pcardB(390+i*280,170,260,300,pbox(s,230,260),{t:''})));
   add(figB('zoe',90,450,{bot:740})+figB('isla',1250,450,{bot:740}));}},
 dia:{ph:400,line:"He's wearing a jacket. She's wearing sneakers.",panels:[
  {pic:{f:[['leo','excited']],p:'jacket'},lines:[['isla','Look at Leo!'],['zoe',"He's wearing a jacket."]]},
  {pic:{figs:[{c:'isla',ring:'sneakers',s:.18}],p:'sneakers'},lines:[['alex','Look at Isla!'],['leo',"She's wearing sneakers."]]}]},
 prac:{line:"What is he wearing? What is she wearing?",items:[{p:{figs:[{c:'alex',ring:'hoodie',s:.22}]}},{p:{figs:[{c:'isla',ring:'socks',s:.16}]}},{p:{figs:[{c:'leo',ring:'sneakers',s:.16}]}}],pills:["He's wearing ___.","She's wearing ___."]},
 game:{name:'Clothes Clue',line:'Clothes Clue! Say it, then tap.',ask:'Look at the friend. What can you say?',done:'You found every clue!',
  rounds:[{c:'isla',name:'Isla',before:{f:[['isla','happy']],p:'socks'},after:{figs:[{c:'isla',ring:'socks',s:.16,e:'excited'}]},say:"She's wearing socks."},
   {c:'leo',name:'Leo',before:{f:[['leo','happy']],p:'sneakers'},after:{figs:[{c:'leo',ring:'sneakers',s:.16,e:'excited'}]},say:"He's wearing sneakers."},
   {c:'zoe',name:'Zoe',before:{f:[['zoe','happy']],p:'overalls'},after:{figs:[{c:'zoe',ring:'overalls',s:.24,e:'excited'}]},say:"She's wearing overalls."},
   {c:'alex',name:'Alex',before:{f:[['alex','happy']],p:'shorts'},after:{figs:[{c:'alex',ring:'shorts',s:.2,e:'excited'}]},say:"He's wearing shorts."}]},
 talk:{line:'Choose a friend. Tell me what they are wearing!',max:1,strip:["He's wearing ___.","She's wearing ___."],
  items:[{k:'Isla',p:{figs:[{c:'isla'}]}},{k:'Alex',p:{figs:[{c:'alex'}]}},{k:'Leo',p:{figs:[{c:'leo'}]}},{k:'Zoe',p:{figs:[{c:'zoe'}]}},{k:'costume',t:'Leo (costume)',p:{f:[['leo','excited']],p:'jacket'}}],replies:[['zoe','Yes!'],['alex','Cool!']]},
 recap:{ask:'Look at a friend. What is he wearing? What is she wearing?',items:['jacket','socks','sneakers','hoodie','skirt','overalls'],pills:["He's wearing ___.","She's wearing ___."],badges:['a jacket, socks, sneakers',"He's / She's wearing"]},
 skills:['Says a jacket, socks, sneakers',"Says \"He's wearing ___.\"","Says \"She's wearing ___.\"",'Describes one friend in the picture'],
 notes:{1:{say:'Ask: "What can you see? What is Leo wearing?" Point to the costume pictures. Any clothes word is great.'},
  2:{say:'Point and say a jacket, socks, sneakers. The child says them after you. Then point to the small pictures: "What is this?"'},
  4:{say:'Point to each friend: "What is he wearing?" "What is she wearing?" Wait, then give the starter.',tips:['Mixing he and she is OK. Point and say it once, then move on.']},
  5:{say:'"Look at the friend. What can you say?" The child says "She\'s wearing socks." and only then taps. The friend appears with the clothes circled.'},
  6:{say:'The child taps one friend and describes them: "She\'s wearing a skirt." You say "Yes!" Then you describe one and the child finds them.'}},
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
