// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): clothes T-shirt, hoodie, pants, shorts, skirt, dress, shoes, overalls, I'm wearing ___., the friends get dressed for school, a Dress the Scene game where each outfit shows only after the child says what the friend is wearing, a pretend outfit chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 4 Lesson 1 "Getting Dressed" (Jaypee's manuscript, 2026-12-19). Overalls added so Zoe's locked outfit can be described (Revision 1).
const SP={id:'b2u4l1',title:"Getting Dressed",num:1,
 goal:"I'm wearing ___.",frames:["I'm wearing ___."],
 words:[{k:'T-shirt',t:'a T-shirt'},{k:'hoodie',t:'a hoodie'},{k:'pants'},{k:'shorts'},{k:'skirt',t:'a skirt'},{k:'dress',t:'a dress'},{k:'shoes'},{k:'overalls'}],
 s1:{line:'The friends get dressed. What can you see?',bub:[['isla','Look at me!',150,250],['alex','Cool!',640,240]],
  draw:add=>{add(figB('isla',120,470,{bot:720})+figB('alex',520,470,{bot:720})+figB('leo',880,470,{bot:720})+figB('zoe',1230,460,{bot:720}));
   add(`<div style="position:absolute;left:1430px;top:250px;width:150px;height:440px;background:#C98B4E;border:6px solid #1A1A1A;border-radius:10px"></div>`);
   add(prop('dress',1440,270,130)+prop('jacket',1440,420,130)+prop('hat',1440,560,130));}},
 dia:{ph:400,line:"I'm wearing a T-shirt. I'm wearing pants.",panels:[
  {pic:{figs:[{c:'leo',ring:['T-shirt','pants'],s:[.2,.18]}],p:{comp:[['T-shirt',0,0,110],['pants',90,90,110]]}},lines:[['leo',"I'm wearing a T-shirt."],['leo',"I'm wearing pants."]]},
  {pic:{figs:[{c:'alex',ring:['hoodie','shorts'],s:[.22,.18]}],p:{comp:[['hoodie',0,0,110],['shorts',90,90,110]]}},lines:[['alex',"I'm wearing a hoodie."],['alex',"I'm wearing shorts."]]}]},
 prac:{line:"Be the friend! I'm wearing…",items:[{p:{figs:[{c:'isla',ring:'skirt',s:.2}]}},{p:{figs:[{c:'zoe',ring:'overalls',s:.24}]}},{p:{figs:[{c:'isla',ring:'shoes',s:.16}]}}],pills:["I'm wearing ___."]},
 game:{name:'Dress the Scene',line:'Dress the Scene! Say it, then tap.',ask:'What are you wearing?',done:'Everyone is ready!',
  rounds:[{c:'alex',before:'hoodie',after:{figs:[{c:'alex',ring:'hoodie',s:.22,e:'excited'}]},say:"I'm wearing a hoodie."},
   {c:'isla',before:'skirt',after:{figs:[{c:'isla',ring:'skirt',s:.2,e:'excited'}]},say:"I'm wearing a skirt."},
   {c:'leo',before:'pants',after:{figs:[{c:'leo',ring:'pants',s:.2,e:'excited'}]},say:"I'm wearing pants."},
   {c:'zoe',before:'overalls',after:{figs:[{c:'zoe',ring:'overalls',s:.24,e:'excited'}]},say:"I'm wearing overalls."}]},
 talk:{line:'Pick a pretend outfit. Tell me!',figs:['zoe','leo'],max:4,strip:["I'm wearing ___."],
  items:[{k:'T-shirt',t:'a T-shirt'},{k:'hoodie',t:'a hoodie'},{k:'pants'},{k:'shorts'},{k:'skirt',t:'a skirt'},{k:'dress',t:'a dress'},{k:'shoes'},{k:'overalls'}],replies:[['zoe','Cool!'],['leo','Me too!']]},
 recap:{ask:"Tell me one thing you're wearing. A pretend outfit is fine.",pills:["I'm wearing ___."],badges:['8 clothes words',"I'm wearing ___."]},
 skills:['Says at least five clothes words',"Says \"I'm wearing ___.\"",'Describes one outfit (pretend is fine)'],
 notes:{1:{say:'Ask: "What can you see? What are the friends doing?" Point to the clothes on the rack.',does:'Names a friend or a piece of clothing.'},
  4:{say:'Point to each picture. The child is the friend: "I\'m wearing a skirt." Wait before you give the starter.'},
  6:{say:'"Pick a pretend outfit!" The child taps up to four clothes and tells you: "I\'m wearing a dress." Answer "Cool!" and swap.',tips:['A pretend outfit is always fine. No questions about real clothes needed.']}},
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
