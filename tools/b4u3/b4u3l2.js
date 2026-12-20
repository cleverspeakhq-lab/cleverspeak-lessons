// SEARCH: An interactive online English lesson for children (Book 4): invitations invitation, picnic, concert, movie night, free, busy, Would you like to come with us? Yes, I'd love to. Sorry, I can't. Maybe next time. What time does it start?, an Invitation Cards game where the child invites and each card opens only after the child speaks, an invite-me chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 3 Lesson 2 "Would You Like to Come?" (Jaypee's Book 4 manuscript, 2026-12-20). "party" (Book 1 Unit 3) and "game" (Book 1) are taught already, so concert and movie night replace them. come and join stay in the sentences.
const FB=(k,f)=>({comp:[[k,0,0,150],[f,110,100,90]]});
const SP={id:'b4u3l2',title:"Would You Like to Come?",num:2,
 goal:"Would you like to come with us? / Yes, I'd love to.",frames:["Would you like to come with us?","Yes, I'd love to.","Sorry, I can't.","Maybe next time.","What time does it start?"],
 words:[{k:'invitation'},{k:'picnic'},{k:'concert'},{k:'movie night'},{k:'free'},{k:'busy'}],
 s1:{line:'Isla has an invitation! Who would like to come?',bub:[['isla','Would you like to come with us?',220,170],['alex',"Yes, I'd love to!",1050,260]],
  draw:add=>{add(prop('invitation',360,370,260)+prop('picnic',660,370,260)+prop('free',960,370,260));add(figB('isla',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'Would you like to come with us?',fs:32,panels:[
  {pic:{f:[['isla','happy'],['alex','excited']],p:'picnic'},lines:[['isla','Would you like to come with us?'],['alex',"Yes, I'd love to!"],['alex','What time does it start?']]},
  {pic:{f:[['isla','happy'],['leo','sad']],p:'busy'},lines:[['isla','Would you like to come, Leo?'],['leo',"Sorry, I can't. Maybe next time."]]}]},
 prac:{line:'Free or busy? Answer the invitation.',h:450,items:[{p:FB('picnic','free')},{p:FB('concert','busy')},{p:FB('movie night','free')}],pills:["Yes, I'd love to.","Sorry, I can't. Maybe next time."]},
 game:{name:'Invitation Cards',line:'Invite your friend, then tap.',ask:'Invite a friend: Would you like to come…?',done:'Great inviting!',w:350,h:460,fs:20,
  rounds:[['leo','concert','the concert',1],['zoe','movie night','movie night',0],['alex','picnic','the picnic',1],['isla','watch a game','the game',1]].map(([c,k,n,y])=>({name:c+k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,y?'excited':'sad']],p:FB(k,y?'free':'busy')},say:`Would you like to come to ${n}?`,lab:`Would you like to come to ${n}?`,reply:y?"Yes, I'd love to!":"Sorry, I can't. Maybe next time.",rc:c}))},
 talk:{line:'Invite me! Pick an event.',max:1,strip:["Would you like to come?","What time does it start?"],replies:[['alex',"Yes, I'd love to!"],['leo',"Sorry, I can't."]],
  items:[{k:'picnic'},{k:'concert'},{k:'movie night'},{k:'watch a game',t:'game'},{k:'museum',t:'museum trip'},{k:'camping'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Invite me: Would you like to come…?',items:['invitation','picnic','concert','movie night','free','busy'],pills:["Would you like to come with us?","Yes, I'd love to. / Sorry, I can't."],badges:['invitation, picnic, concert, movie night','free, busy']},
 skills:['Says invitation, picnic, concert, movie night, free, busy','Invites: "Would you like to come with us?"','Accepts or says no politely','Asks "What time does it start?"'],
 notes:{1:{say:'Ask: "What is this?" (an invitation). "Would you like to come?"',does:'Says "yes" or a word.'},
  2:{say:'Say each word. Free = an empty, happy day. Busy = a full day. The child says it after you.',goal:'invitation, picnic, concert, movie night, free, busy'},
  4:{say:'Free = "Yes, I\'d love to." Busy = "Sorry, I can\'t. Maybe next time."'},
  5:{say:'The child invites the friend for the card, then taps. The friend says yes or no.'},
  6:{say:'The child invites you. Say yes, then ask "What time does it start?" Next time say "Sorry, I can\'t." Then you invite the child.',tips:['Saying no politely is a skill too. Praise it.']}},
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
