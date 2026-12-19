// SEARCH: An interactive online English lesson for young children (Book 3): getting ready for friends, Are we ready? Not yet. Let's clean up. Let's set the table. Don't run! Don't jump!, review chores, a Get Ready! game where each card opens only after the child says the line, a help-Zoe-get-ready role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 6 Lesson 4 "Let's Get Ready" (Jaypee's manuscript, 2026-12-19). "don't run / don't jump" come here from Lesson 3. "clean up" is review (Book 2 Unit 2). "I usually ___" is left out (usually was optional in Lesson 2).
const SP={id:'b3u6l4',title:"Let's Get Ready",num:4,
 goal:"Are we ready? / Not yet. Let's clean up.",frames:["Are we ready?","Not yet.","Let's ___.","Don't ___!"],
 words:[{k:'ready'},{k:'not yet'},{k:"don't run"},{k:"don't jump"}],review:[{k:'clean up'},{k:'set the table'},{k:'wash the dishes'},{k:'take out the garbage'}],
 s1:{line:'Friends are coming! Are Zoe and Leo ready?',bub:[['zoe','Are we ready?',300,170],['leo','Not yet!',1300,170]],
  draw:add=>{add(prop('sofa',420,380,360)+prop('ball',820,600,110)+prop('kite',300,560,150)+prop('teddy bear',360,600,130)+prop('table',1000,470,260));add(prop('cup',1040,478,80)+prop('plate',1130,492,90));add(figB('zoe',60,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:"Are we ready? Not yet. Let's clean up.",panels:[
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'not yet'},lines:[['zoe','Are we ready?'],['leo','Not yet.']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'clean up'},lines:[['zoe','What do we need to do?'],['leo',"Let's clean up!",'excited']]}]},
 prac:{line:"Let's get ready!",h:450,items:[{p:'set the table'},{p:"don't run"},{p:"don't jump"}],pills:["Let's ___.","Don't ___!"]},
 game:{name:'Get Ready!',line:'Say it, then tap.',ask:'Are we ready?',done:"We're ready! Have fun!",w:350,h:460,fs:26,
  rounds:[['clean up',"Let's clean up."],['set the table',"Let's set the table."],["don't run","Don't run!"],["don't jump","Don't jump!"]].map(([k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[['zoe','excited']],p:k},say,lab:say}))},
 talk:{line:'Help Zoe get ready! What can we do?',max:1,strip:["Let's ___.","Don't ___!","Are we ready?"],replies:[['zoe','OK! Are we ready now?'],['leo',"Yes! We're ready!"]],
  items:['clean up','set the table','wash the dishes','take out the garbage',"don't run","don't jump"].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Are we ready? Tell me one thing to do.',items:['ready','not yet',"don't run","don't jump"],pills:["Let's ___.","Don't ___!"],badges:['Are we ready? Not yet.',"Let's ___. / Don't ___!"]},
 skills:['Asks "Are we ready?"','Answers "Not yet."','Says "Let\'s ___." with a chore','Says "Don\'t run!" / "Don\'t jump!"'],
 notes:{1:{say:'Ask: "Friends are coming! Is the room ready?"',does:'Says yes, no or names a thing.'},
  2:{say:'Ready = thumbs up. Not yet = wait hand. Don\'t run / Don\'t jump = shake your head. The small cards are review chores.',goal:"ready, not yet, don't run, don't jump"},
  4:{say:'Point: "What can we do?" ("Let\'s set the table.") For the red signs: "Don\'t run!"'},
  5:{say:'Ask "Are we ready?" The child says the line on the card, then taps.'},
  6:{say:'You are Zoe: "Are we ready?" The child says "Not yet. Let\'s ___." or a safety line. Keep going until "We\'re ready!"'}},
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
