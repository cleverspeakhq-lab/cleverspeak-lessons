// SEARCH: An interactive online English lesson for young children (Book 3): directions go straight, turn left, turn right, Excuse me. Where's the ___? Go straight. Turn left. Thank you., a T-junction map, a Route Finder game where the route appears only after the child gives the directions, a help-a-visitor chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 2 Lesson 3 "Excuse Me!" (Jaypee's manuscript, 2026-12-19). Routes are at most two steps: "Go straight." / "Go straight. Turn left/right."
const TM=(P,r,q)=>({html:(W,H)=>{const s=Math.min(W,H);return `<div style="width:${s}px;height:${s}px">${B3.tmap(P,r,{q})}</div>`;}});
const SP={id:'b3u2l3',title:"Excuse Me!",num:3,
 goal:"Excuse me. Where's the post office? / Go straight. Turn left.",frames:["Excuse me. Where's the ___?","Go straight.","Turn left.","Turn right.","Thank you."],
 words:[{k:'go straight'},{k:'turn left'},{k:'turn right'}],
 s1:{line:"Can you help me? Where's the post office?",bub:[['zoe','Excuse me!',120,200],['alex','Hi!',1330,220]],
  draw:add=>{add(`<div style="position:absolute;left:520px;top:120px;width:560px;height:560px">${B3.tmap(['post office','library','supermarket'],null,{q:0})}</div>`);add(figB('zoe',120,440,{bot:780})+figB('alex',1280,440,{bot:780}));}},
 dia:{line:"Where's the post office? Go straight. Turn left.",ph:340,fs:30,panels:[
  {pic:{f:[['zoe','happy'],['alex','happy']],p:{html:(W,H)=>`<div style="width:${H}px;height:${H}px">${B3.tmap(['post office','library','supermarket'],'L',{q:0})}</div>`},pr:.42},lines:[['zoe',"Excuse me. Where's the post office?"],['alex','Go straight. Turn left.'],['zoe','Thank you!','excited']]},
  {pic:{f:[['leo','happy'],['isla','happy']],p:{html:(W,H)=>`<div style="width:${H}px;height:${H}px">${B3.tmap(['post office','library','supermarket'],'R',{q:2})}</div>`},pr:.42},lines:[['leo',"Excuse me. Where's the supermarket?"],['isla','Go straight. Turn right.'],['leo','Thank you!','excited']]}]},
 prac:{line:'Start at the pin. How do you get there?',h:460,items:[{p:TM(['park','library','movie theater'],'S',1)},{p:TM(['park','library','movie theater'],'R',2)},{p:TM(['park','library','movie theater'],'L',0)}],pills:["Excuse me. Where's the ___?","Go straight. Turn left. / Turn right."]},
 game:{name:'Route Finder',line:'Route Finder! Say the way, then tap.',ask:"Excuse me. Where's the ___?",done:'Every visitor found the way!',w:360,h:470,fs:24,
  rounds:[[['library','park','movie theater'],2,'R','Go straight. Turn right.'],[['post office','department store','supermarket'],0,'L','Go straight. Turn left.'],[['park','library','supermarket'],1,'S','Go straight.'],[['movie theater','post office','department store'],0,'L','Go straight. Turn left.']].map(([P,q,r,say])=>({name:P[q],
   before:TM(P,null,q),after:TM(P,r,q),say,lab:say}))},
 talk:{line:'Help a visitor! Where is it?',strip:["Where's the ___?","Go straight. Turn ___.","Thank you!"],replies:[['zoe','Thank you!'],['leo',"You're welcome."]],
  draw:add=>{add(`<div style="position:absolute;left:520px;top:120px;width:560px;height:560px">${B3.tmap(['supermarket','movie theater','library'],null)}</div>`);add(figB('zoe',120,440,{bot:780})+figB('leo',1280,440,{bot:780}));}},
 recap:{ask:'Ask me the way. Then tell me the way.',pills:["Excuse me. Where's the ___?","Go straight. Turn left. / Turn right."],badges:['go straight, turn left, turn right','Excuse me. Where\'s the ___?']},
 skills:['Says go straight, turn left, turn right','Asks "Excuse me. Where\'s the ___?"','Gives a two-step route','Says "Thank you." / "You\'re welcome."'],
 notes:{1:{say:'Ask: "Where does Zoe want to go?" Point to the pin (start) and the ringed post office.',does:'Says "post office".'},
  2:{say:'Act it out: walk forward (go straight), point left, point right. The child copies and says it.'},
  3:{say:'Trace the dotted path with your finger while you read. Always start at the pin at the bottom.'},
  4:{say:'Point to the ringed place: "Excuse me. Where\'s the library?" The child gives the way from the pin.'},
  5:{say:'Ask: "Excuse me. Where\'s the movie theater?" (the ringed place). The child says the way and only then taps. The path appears.'},
  6:{say:'You are a visitor: "Excuse me. Where\'s the library?" The child gives the way, you say "Thank you!", the child says "You\'re welcome." Then swap.',tips:['Left and right are from the pin, looking up the road.']}},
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
