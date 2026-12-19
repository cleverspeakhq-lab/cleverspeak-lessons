// SEARCH: An interactive online English lesson for young children (Book 3): weather cloudy, windy, stormy, review sunny, rainy, today, yesterday, How's the weather today? It's sunny. How was it yesterday? It was rainy., a Weather Match game where each card opens only after the child says the sentence, a compare-two-days chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 7 Lesson 4 "How Was the Weather?" (Jaypee's manuscript, 2026-12-19). sunny and rainy are review (Book 2 Unit 4); new words are cloudy, windy, stormy.
const DAY=(t,k,w,h)=>{const fs=Math.max(20,Math.round(h*.075)),ps=Math.min(w,h-fs*1.6-8);return `<div style="width:${w}px;height:${h}px;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="font:700 ${fs}px/1.3 Fredoka,system-ui,sans-serif;color:#16223F;background:${t==='today'?'#FFE07A':'#E3E8EF'};border:3px solid #1A1A1A;border-radius:12px;padding:0 12px">${t}</div><div style="width:${ps}px;height:${ps}px">${B2.svg(k)}</div></div>`;};
const TY=(y,t)=>({html:(W,H)=>{const w=(W-12)/2;return `<div style="width:${W}px;height:${H}px;display:flex;gap:12px;align-items:center">${DAY('yesterday',y,w,H)}${DAY('today',t,w,H)}</div>`;}});
const SP={id:'b3u7l4',title:"How Was the Weather?",num:4,
 goal:"It's sunny today. / It was rainy yesterday.",frames:["How's the weather today?","It's ___ today.","How was it yesterday?","It was ___ yesterday."],
 words:[{k:'cloudy'},{k:'windy'},{k:'stormy'},{k:'today'}],review:[{k:'sunny'},{k:'rainy'},{k:'snowy'},{k:'yesterday'}],
 s1:{line:'Yesterday and today. How is the weather?',bub:[['zoe',"How's the weather today?",300,170],['leo',"It's sunny!",1270,170]],
  draw:add=>{add(`<div style="position:absolute;left:330px;top:265px;width:940px;height:420px">${TY("rainy","sunny").html(940,420)}</div>`);add(figB('zoe',40,420,{bot:780}));add(figB('leo',1360,420,{bot:780}));}},
 dia:{line:"It's sunny today. It was rainy yesterday.",panels:[
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'sunny'},lines:[['zoe',"How's the weather today?"],['leo',"It's sunny."]]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'rainy'},lines:[['zoe','How was it yesterday?'],['leo','It was rainy.']]}]},
 prac:{line:'Yesterday and today. Say both!',h:460,items:[{p:TY('stormy','cloudy')},{p:TY('windy','sunny')},{p:TY('cloudy','rainy')}],pills:["It was ___ yesterday.","It's ___ today."]},
 game:{name:'Weather Match',line:'Say the sentence, then tap.',ask:'How is the weather?',done:'Great weather report!',w:350,h:460,fs:22,
  rounds:[['cloudy','today'],['windy','yesterday'],['stormy','yesterday'],['sunny','today']].map(([k,d])=>({name:k,before:{comp:[[d,0,0,80],[k,40,40,160],['q',150,150,50]]},after:{f:[['leo','excited']],p:k},say:d==='today'?`It's ${k} today.`:`It was ${k} yesterday.`,lab:d==='today'?`It's ${k} today.`:`It was ${k} yesterday.`}))},
 talk:{line:'Pick two days. Tell me the weather!',max:1,strip:["It was ___ yesterday.","It's ___ today."],replies:[['zoe','Brr! Stormy!'],['leo','How was it yesterday?']],
  items:[['stormy','sunny'],['rainy','windy'],['cloudy','snowy'],['sunny','cloudy']].map(([y,t])=>({k:y+'-'+t,p:TY(y,t)})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:360,nolab:1})},
 recap:{ask:'Point to a picture. How was the weather?',items:['cloudy','windy','stormy','sunny','rainy'],pills:["It's ___ today.","It was ___ yesterday."],badges:['cloudy, windy, stormy',"It's ___ today. / It was ___ yesterday."]},
 skills:['Says cloudy, windy, stormy','Answers "How\'s the weather today?"','Says "It was ___ yesterday."','Asks "How was it yesterday?"'],
 notes:{1:{say:'Point to each side: "Yesterday... today. How is the weather?"',does:'Says a weather word.'},
  2:{say:'Say each word with a gesture (windy = blow, stormy = boom!). Today = point down, yesterday = point back. The small cards are review.',goal:'cloudy, windy, stormy, today'},
  4:{say:'Point to a card: "How was it yesterday?" ("It was stormy yesterday.") "How\'s the weather today?"'},
  5:{say:'The little calendar says today or yesterday. The child says the sentence, then taps.'},
  6:{say:'The child picks a card and says both days. Then you ask "How was it yesterday?"',tips:['Use the pictures, not the child\'s real town or trips.']}},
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
