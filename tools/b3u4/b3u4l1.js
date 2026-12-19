// SEARCH: An interactive online English lesson for young children (Book 3): family words aunt, uncle, cousin, review mother, father, grandmother, grandfather, Who's that? He's my uncle. She's my aunt. They're my cousins., Zoe's pretend family picture, a Family Detective game where each family card opens only after the child says who it is, an introduce-the-family chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 4 Lesson 1 "Meet My Family" (Jaypee's manuscript, 2026-12-19). A fictional family (Zoe's); the child never has to talk about their own family.
const FAMP=['grandmother','grandfather','aunt','uncle','mother','father','cousins'];
function famBoard(W,H,hl){const per=4,cw=W/per,ch=H/2,s=Math.min(cw,ch)*.86;let h=`<div style="position:relative;width:${W}px;height:${H}px;background:#FFF8E1;border:8px solid #C98B4E;border-radius:18px">`;
  FAMP.forEach((k,i)=>{const r=i<4?0:1,col=r?i-4+.5:i,x=col*cw+(cw-s)/2,y=r*ch+(ch-s)/2,on=(hl||[]).includes(k);
    h+=`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:#fff;${on?'box-shadow:0 0 0 7px #EF8A68;':''}overflow:hidden">${B2.svg(k)}</div>`;});
  return h+'</div>';}
const FB=(hl)=>({html:(W,H)=>famBoard(W,H,hl)});
const SP={id:'b3u4l1',title:"Meet My Family",num:1,
 goal:"Who's that? / She's my aunt.",frames:["Who's that?","He's my ___.","She's my ___.","They're my cousins."],
 words:[{k:'aunt'},{k:'uncle'},{k:'cousin',p:'cousins'}],review:[{k:'mother'},{k:'father'},{k:'grandmother'},{k:'grandfather'}],
 s1:{line:"Zoe's family picture! Who can you see?",bub:[['zoe','Meet my family!',1180,190,120]],
  draw:add=>{add(`<div style="position:absolute;left:120px;top:140px">${famBoard(1000,560)}</div>`);add(figB('zoe',1260,460,{bot:780}));}},
 dia:{line:"Who's that? She's my aunt.",panels:[
  {pic:{f:[['alex','happy'],['zoe','happy']],p:'aunt'},lines:[['alex',"Who's that?"],['zoe',"She's my aunt.",'excited']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:{comp:[['uncle',0,0,110],['cousins',90,80,110]]}},lines:[['leo',"Who's that?"],['zoe',"He's my uncle.",'excited'],['zoe',"They're my cousins.",'excited']]}]},
 prac:{line:"You are Zoe! Who's that?",h:430,items:[{p:'uncle'},{p:'cousins'},{p:'aunt'}],pills:["He's my ___. / She's my ___.","They're my cousins."]},
 game:{name:'Family Detective',line:'Family Detective! Say it, then tap.',ask:"Who's that?",done:'You know the whole family!',w:360,fs:28,
  rounds:[['aunt',"She's my aunt."],['cousins',"They're my cousins."],['uncle',"He's my uncle."],['grandfather',"He's my grandfather."]].map(([k,say])=>({name:k,before:{comp:[[k,20,20,160],['q',140,130,56]]},after:{f:[['zoe','excited']],p:k},say,lab:say}))},
 talk:{line:'Introduce the family!',max:1,strip:["This is my ___.","He's my ___.","They're my cousins."],replies:[['zoe','Nice to meet you!'],['leo','Cool!']],
  items:['aunt','uncle','cousins','grandmother','grandfather','mother','father'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:260})},
 recap:{ask:"Point to someone. Who's that?",items:['aunt','uncle','cousin'],pills:["He's my ___. / She's my ___.","They're my cousins."],badges:['aunt, uncle, cousin',"Who's that?"]},
 skills:['Says aunt, uncle, cousin','Asks "Who\'s that?"','Says "He\'s my ___." / "She\'s my ___."','Says "They\'re my cousins."'],
 notes:{1:{say:'Ask: "Who can you see in Zoe\'s family?" Grandparents and parents are review.',does:'Names a family member.'},
  2:{say:'Point and say: aunt, uncle, cousin. One cousin, two cousins. The small cards are review.',goal:'aunt, uncle, cousin'},
  4:{say:'The child is Zoe. Point: "Who\'s that?" ("He\'s my uncle.")'},
  5:{say:'Point to the ringed person: "Who\'s that?" The child answers as Zoe and only then taps.'},
  6:{say:'The child introduces three of Zoe\'s family: "This is my aunt." You say "Nice to meet you!" A pretend family is great too.',tips:['Never ask about the child\'s real family.']}},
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
