/* =================== FROM THE PLAIN DESCRIPTION TO THE PLAYER =================== */
const Q=SP,COR=Q.core,GOAL=COR.join(' / ');
const L1=ps(Q.s1.l).map(pl),L3=ps(Q.s3.l).map(pl),W2=ps(Q.w).map(pi),Y=pl(Q.y.b),YR=(Q.y.r||[]),YA=Q.y.a?ps(Q.y.a).map(pi):[];
const P4={m:pl(Q.p.m),a:ps(Q.p.a).map(pi),b:Q.p.b?ps(Q.p.b).map(pi):null,f:Q.p.f};
const LESSON={id:Q.id,title:Q.t,num:Q.num};
const LINES={hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!'}};COR.forEach((t,i)=>LINES['core'+i]={t:t.replace(/___/g,'…'),q:/\?$/.test(t)?1:0});Object.keys(LINES).forEach(k=>LINES[k].who='mj');
const LINE_ORDER=Object.keys(LINES),SHARED_FROM={},STORY_SLIDE=-1;
const CAST={};for(let i=0;i<9;i++)CAST[i]=['mj'];
const def=(n,o)=>Object.assign({n,slots:0,goal:GOAL,br:[],tips:[]},o);
const SLIDES=[
 def(0,{title:'Cover',min:0,say:`"Hello! Welcome to Cleverspeak!" Read the title together: "${Q.t}".`,does:'Says hello.',goal:''}),
 def(1,{title:'The comic starts',stage:'Stage 1 · 2 min',min:2,type:'look',line:Q.s1.i||'Read the comic. What is happening?',say:`Read the bubbles aloud. The story: ${Q.s} Then ask the question in the yellow bubble.`,does:'Says a word, a short phrase or a sentence. Everything is welcome.'}),
 def(2,{title:'Words',stage:'Stage 2 · 4 min',min:4,type:'listen',line:'Look, listen and say.',say:'Read each word and sentence. The child points and says it. Ask an either/or question to check: "Is this … or …?"',does:'Says two or more of the words or sentences.',tips:['Tap a card to light it up.']}),
 def(3,{title:'Read the comic together',stage:'Stage 3 · 4 min',min:4,type:'story',line:'Read the comic together.',say:'Read the whole comic once. Read it again: the child takes one of the friends. Swap.',does:'Reads or says one part.',tips:['The child can change the words and make it their own.']}),
 def(4,{title:'Try it',stage:'Stage 4 · 4 min',min:4,type:'talk',line:Q.p.l,say:`Read ${CH[P4.m.c].name}'s example. The child picks a card and says the sentence. Tap the card and the whole sentence appears.`,does:`Says two short sentences with ${P4.b?'one card from each row':'the cards'}.`,br:[['Says one word','Say it back as a sentence. They try again.'],['Is stuck','Give two choices, then model it once.']]}),
 def(5,{title:Q.g.n,stage:'Stage 5 · 5 min',min:5,type:'play',line:Q.g.l,say:'',does:'Speaks on every turn.'}),
 def(6,{title:'Your turn',stage:'Stage 6 · 4 min',min:4,type:'talk',line:Q.y.l,say:`Make it a real little chat. ${Q.tip||'Listen, answer naturally, then ask one more question.'}`,does:Q.o,tips:[`One clear sentence is a success. Ready for more? Ask: "${Q.x}"`,`Tap ${CH[Y.c].name} to change what ${CH[Y.c].name} says.`,'Pretend answers are always fine.'],br:[['Points only','Ask a choice question.'],['No answer','Point to "You can say", or model one sentence.']]}),
 def(7,{title:'Recap',stage:'Stage 7 · 2 min',min:2,slots:1,type:'review',line:'Look what you can do!',say:'The child says one sentence from today. Praise one real thing you heard, then tick the badges and fill in the assessment.',does:'Says one sentence again.',tips:['Tap a badge on the screen to turn it green.']}),
 def(8,{title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Says goodbye.',goal:'',tips:["Finish the assessment if you didn't on the last slide."]})];
const SKILLS=[Q.o].concat(Q.bd),WORD_LIST=W2.map(w=>w.t).concat(COR);
const GUIDE=[['One word','Accept it, then say the full sentence once.'],['Silence','Wait, then start the sentence.']];
const RECAP=Q.bd.map(t=>({k:'talk',t})),RECAP_STEPS=()=>[];
const STATE0=()=>({g:G0(),cap:null,lit:null,cur:null,p4:[null,null],yr:0,ys:[],rk:null});
const GM=(()=>{if(!GK[Q.g.k])throw new Error('no game '+Q.g.k);return GK[Q.g.k](Q.g);})();
const gDone=()=>S.g.open.length>=GM.n;
function gSaid(){if(gDone())return;if(S.g.sh!=null)gs({sh:null});if(!GM.ready())GM.auto();GM.commit();fire({t:'celebrate'});}
function render1(add){c4bg(add,'paper');const n=L1.length;add(cpan(30,134,1540,610,CSCENE(Q.s1.bg)+crowd(L1,1528,598),{cap:Q.s1.cap}));
  add(crowdB(L1,30,134,1540,610,{pad:Q.s1.cap?58:16}));add(cb(330,752,1200,122,Q.s1.you,{you:1,fs:46,v:'mid',tail:'n'}));add(`<div class="csb" style="left:40px;top:776px;cursor:default;background:#EF8A68">YOUR TURN!</div>`);}
function render2(add){c4bg(add,'grid');const n=W2.length,b=gr(n,n,1520,450,40,142,24);W2.forEach((w,i)=>{const [x,y,ww,h]=b(i),q=Math.min(ww,400);add(cc(x+(ww-q)/2,y,q,h,{p:w.p,t:w.t,bg:PAL[i%6],on:S.cur==='w'+i,act:'c:w'+i,fs:46}));});
  add(pills(COR,620,240,52));}
function render3(add){c4bg(add,'paper');const n=L3.length,b=gr(n,n,1530,600,35,140,22);
  L3.forEach((l,i)=>{const [x,y,w,h]=b(i),you=l.c==='you',bub=h*.42,bgk=Q.s3.bg||Q.s1.bg;
    add(cpan(x,y,w,h,you?`<div class="c4dots" style="position:absolute;inset:0;background-color:#FFF3B8"></div><div class="cstx" style="top:72%;font-size:${Math.min(90,w/4.6)}px;color:#EF8A68;-webkit-text-stroke:3px #111">YOU!</div>`:(i%2?`<div class="c4dots" style="position:absolute;inset:0;background-color:${C4TINT[l.c]}"></div>`:CSCENE(bgk))+`<img src="${EXPR_DIR}${l.c}_${c4e(l.c,l.e)}.png" alt="" style="position:absolute;left:${l.x?38:50}%;transform:translateX(-50%);bottom:-6px;height:${Math.min(h*.56,w*.86)}px">`+(l.x?`<div style="position:absolute;right:12px;bottom:14px;width:${w*.32}px;height:${w*.32}px">${pic(l.x)}</div>`:''),{num:i+1,rot:[-.7,.6,-.5,.7][i%4]}));
    add(cb(x+20,y+16,w-40,bub-20,l.t,{fs:42,you}));});
  add(pills(COR,756,132,40));}
function render4(add){c4bg(add,'grid');const m=P4.m,two=!!P4.b,H=two?256:0;add(cpan(30,140,400,600,CSCENE(Q.p.bg||Q.s1.bg)+`<img src="${EXPR_DIR}${m.c}_${c4e(m.c,m.e)}.png" alt="" style="position:absolute;left:50%;transform:translateX(-50%);bottom:-4px;height:320px">`));add(cb(42,152,376,250,m.t,{fs:44}));add(c4tag(m.c,46,690));
  const row=(a,r,y,h)=>{const per=two?a.length:a.length===4?2:per6(a.length),b=gr(a.length,per,1100,h,465,y,24);a.forEach((c,i)=>{const [x,yy,w,hh]=b(i),q=Math.min(w,430);add(cc(x+(w-q)/2,yy,q,hh,{p:c.p,t:c.t,on:S.p4[r]===i,act:`c:${r}_${i}`,bg:PAL[(i+r*3)%6],fs:42}));});};
  if(two){row(P4.a,0,140,286);row(P4.b,1,454,286);}else row(P4.a,0,140,600);
  const v=[S.p4[0]!=null?P4.a[S.p4[0]].t:null,two&&S.p4[1]!=null?P4.b[S.p4[1]].t:null];
  add(pills([P4.fx?'':fillS(P4.f,v)],752,136,58));}
// fill the blanks that have a picked card, keep the others open
function fillS(f,v){let i=0;return f.replace(/___/g,()=>{const x=v[i++];return x==null?'___':x;});}
function render5(add){c4bg(add,'paper');GM.render(add);const f=Q.g.say||(Q.g.f?[Q.g.f]:COR);add(pills(f,764,72,36));
  add(`<div class="csd">${Array.from({length:GM.n},(_,i)=>`<i class="${i<S.g.open.length?'on':''}">${BB_STAR}</i>`).join('')}</div>`);}
function render6(add){c4bg(add,'paper');const lines=[Y.t].concat(YR),t=lines[S.yr%lines.length],n=YA.length,two=n>0;
  add(`<div data-act="y:1" style="cursor:pointer">${cpan(30,140,two?700:900,600,CSCENE(Q.y.bg||Q.s1.bg)+`<img src="${A}${Y.c}_${C4POSE[Y.c].includes(Y.z)?Y.z:(POSE4[Y.e]&&C4POSE[Y.c].includes(POSE4[Y.e])?POSE4[Y.e]:'stand')}.png" alt="" style="position:absolute;left:50%;transform:translateX(-50%);top:216px;height:680px">`)}</div>`);
  add(cb(50,156,two?660:860,210,t,{fs:50,act:'y:1'}));add(c4tag(Y.c,50,690));if(Q.y.role)add(`<div class="c4tag" style="left:${two?500:700}px;top:690px;background:#FFD84D">${T(Q.y.role)}</div>`);
  add(c4sfx('YOUR TURN!',two?770:980,146,{rot:-3,fs:60,col:'#EF8A68'}));
  if(two){const b=gr(n,per6(n)===3||n===2?per6(n):n===4?2:per6(n),790,500,775,238,22);YA.forEach((c,i)=>{const [x,y,w,h]=b(i);add(cc(x,y,w,h,{p:c.p,t:c.t,on:S.ys.includes(i),act:'s:'+i,bg:PAL[i%6],fs:38}));});}
  else add(cb(970,260,580,400,'…',{you:1,fs:120}));
  add(strip(Q.y.say||COR));}
function recapStage(add){c4bg(add,'paper');add(c4pan(30,140,600,420,BOOKART(588,408)));add(c4sfx('LOOK WHAT YOU CAN DO!',40,600,{fs:54,rot:-2}));
  const n=COR.length,h=600/n;COR.forEach((t,i)=>add(cb(660,140+i*h,480,h-16,t,{v:'mid',fs:42,tail:'l',on:S.rk===i,act:'rk:'+i})));
  RECAP.forEach((b,i)=>{const on=S.badges.includes(i),H=600/RECAP.length;add(`<div class="csc${on?' ok':''}" data-act="b:${i}" style="cursor:pointer;left:1180px;top:${140+i*H}px;width:370px;height:${H-26}px;background:${on?'#D9F2DD':'#fff'}"><div style="position:absolute;left:14px;top:50%;margin-top:-45px;width:90px;height:90px;${on?'':'filter:grayscale(1);opacity:.35'}">${BB_STAR}</div><div style="position:absolute;left:116px;right:12px;top:0;bottom:0;display:flex;align-items:center;font:900 32px/1.12 Nunito,sans-serif;color:#16223F"><span class="fitb" data-fs="36">${T(b.t)}</span></div></div>`);});
  add(pills(['Say one sentence from today!'],770,100,46));}
function renderSlide(n,add){({1:render1,2:render2,3:render3,4:render4,5:render5,6:render6})[n](add);}
function BOOKART(w,h){return SP.book===5?c4grpOn('all',w,h,1.05):`<img src="../shared/crew/book${SP.book}-crew.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0">`;}
c4cover=function(add){const L=LESSON.title.length,fs=L>26?72:L>18?84:104;add(`<div class="c4cover"><div class="c4rays"></div>
  ${SP.book===5?`<div class="c4p" style="left:800px;top:150px;width:760px;height:500px;transform:rotate(2deg)"><div class="in">${c4grp('50% 0')}</div></div>`:`<div class="c4p" style="left:800px;top:90px;width:760px;height:640px;transform:rotate(2deg)"><div class="in">${BOOKART(748,628)}</div></div>`}
  <img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:70px;top:60px;height:84px;z-index:7">
  <div style="position:absolute;left:70px;top:190px;z-index:7;font:400 44px Bangers,Impact,sans-serif;letter-spacing:3px;color:#FFD84D">BOOK ${SP.book} · ${T(SP.bookName.toUpperCase())}</div>
  <div style="position:absolute;left:60px;top:270px;width:700px;height:330px;z-index:7;display:flex;flex-direction:column;gap:34px;align-items:flex-start"><div class="c4ttl" style="position:relative;max-width:690px;font-size:${fs}px">${T(LESSON.title)}</div>
  <div style="font:900 38px/1.2 Nunito,system-ui,sans-serif;color:#fff;padding-left:10px">Unit ${SP.unit} · Lesson ${LESSON.num}<br><span style="color:#cfdaf3;font-size:30px">${T(SP.unitName)}</span></div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#FFD84D;border-top:6px solid #111;z-index:6;display:flex;align-items:center;gap:26px;padding-left:70px">${ORDER.map(c=>`<span style="font:400 40px Permanent Marker,'Comic Neue',sans-serif;background:${C4COL[c]};border:3px solid #111;padding:0 18px;transform:rotate(${c.length%2?-3:3}deg)">${CH[c].name}</span>`).join('')}</div></div>`);};
c4bye=function(add){const nm=(S.name||'').trim();c4bg(add,'navy');add(`<div class="c4p" style="left:560px;top:170px;width:980px;height:660px;transform:rotate(-1.5deg)"><div class="in">${BOOKART(968,648)}</div></div>`);
  add(c4sfx('GREAT JOB'+(nm?', '+nm.toUpperCase():'')+'!',60,60,{fs:nm.length>8?84:110,rot:-5}));add(cb(50,300,480,260,Q.last?'You did it! Speak up and shine!':'See you next time!',{fs:58,tail:'r'}));add(`<img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:70px;bottom:50px;height:70px;z-index:7">`);};
function bbQ(){if(SLIDES[S.slide].n!==5)return null;if(gDone())return {t:Q.g.done||'You did it! Great speaking!',k:'praise'};if(S.g.sh==null&&GM.ready())return {t:'Now say it!',k:'ask'};return null;}
function afterRender(n){c4After(n);fitAll(stage);}
function onAct(a){const n=SLIDES[S.slide].n,i=String(a.v).indexOf(':'),k=i<0?a.v:a.v.slice(0,i),v=i<0?'':a.v.slice(i+1);
  if(n===5){if(k==='next'){gs({sh:null});return;}if(k==='g'&&!gDone())GM.tap(v);return;}
  if(k==='c'&&n===4){const [r,j]=v.split('_').map(Number),p=S.p4.slice();p[r]=p[r]===j?null:j;set({p4:p});return;}
  if(k==='c')set({cur:S.cur===v?null:v});if(k==='y')set({yr:S.yr+1});if(k==='s')set({ys:tog(S.ys,+v)});if(k==='rk')set({rk:S.rk===+v?null:+v});if(k==='b')set({badges:tog(S.badges,+v)});}
function stepsFor(){return[];}
function toolbox(n){if(n!==5)return bbNotes(n);const m=GM.say()||COR[0],dn=gDone();
  const g=[{g:'idea',t:'How to play',list:1,items:[{t:Q.g.how||(({react:'Read the friend\'s bubble. The child picks a good answer and says it. More than one answer can be right.',cover:'The child taps boxes to open the picture bit by bit, then guesses and says the sentence.',order:'The child finds the next picture and says the sentence.',match:'The child finds the partner for the picture on top and says the sentence.',mix:'The child picks one card from each row and says the sentence.',map:'The child tells you the way. Tap the right arrow and say it.',chat:'Read the message. The child answers aloud, and the answer appears in the chat.',stage:'The child picks a topic, then says each line on the stage.',board:'Read the card. The child says an answer and moves along the path.',who:'Read the clue. The child says who or what it is, then taps it.',bubble:'Read each friend. The child says the words for the empty bubble.',vs:'The child looks at the two pictures, picks one and says the sentence.',spin:'The child taps SPIN and talks about the picture.',sched:'The child taps a box and asks the question. The friend answers.'})[Q.g.k]||'The child taps a card and says the sentence.')},{t:'You take the first turn if they need an example. Then swap: the child asks and you answer.'}]}];
  if(!dn)g.push({g:'game',t:'When they say it',items:[{t:'✓ They said it! (star)',f:gSaid}]});
  if(S.g.sh!=null&&!dn)g.push({g:'play',items:[{t:'Next one ▶',f:()=>gs({sh:null})}]});
  g.push({g:'praise',items:BB_PRAISE.map(t=>praise(t))});
  g.push({g:'stuck',items:(dn?[]:[Object.assign(ask(m),{t:'Show an example: "'+m+'"',on:!!(S.cap&&S.cap.t===m)})]).concat([{t:'Play again from the start',f:()=>set({g:G0(),cap:null})}])});
  return g;}
