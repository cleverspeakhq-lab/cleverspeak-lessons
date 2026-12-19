// SEARCH: An interactive online English lesson for young children (Book 3): jobs cook, bus driver, pilot, firefighter, salesperson, vet, What does a ___ do? A cook makes food. A bus driver drives a bus. A pilot flies a plane., a Guess My Job game where each worker appears only after the child guesses the job, an interview-the-workers chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 3 Lesson 2 "What Do They Do?" (Jaypee's manuscript, 2026-12-19). Six jobs on screen: 4 new (cook, bus driver, pilot, firefighter) + salesperson and vet from Lesson 1.
const JD={cook:['make food','makes food'],'bus driver':['drive a bus','drives a bus'],pilot:['fly a plane','flies a plane'],firefighter:['fight fires','fights fires'],salesperson:['sell things','sells things'],vet:['help animals','helps animals']};
const JP=(j)=>({comp:[[j+'_p',0,30,100],[JD[j][0],100,30,100]]});
const SP={id:'b3u3l2',title:"What Do They Do?",num:2,
 goal:"What does a cook do? / A cook makes food.",frames:["What does a ___ do?","A cook makes food.","A bus driver drives a bus.","You're a ___!"],
 words:['cook','bus driver','pilot','firefighter'].map(k=>({k})),review:[{k:'salesperson'},{k:'vet'}],
 s1:{line:'Jobs in action! What do they do?',
  draw:add=>{['cook','bus driver','pilot','firefighter'].forEach((j,i)=>add(prop(j+'_p',60+i*385,170,220)+prop(JD[j][0],120+i*385,400,250)));}},
 dia:{line:'What does a cook do? A cook makes food.',panels:[
  {pic:{f:[['isla','happy']],p:JP('cook'),pr:.62},lines:[['isla','What does a cook do?'],['alex','A cook makes food.','excited']]},
  {pic:{f:[['zoe','happy']],p:JP('bus driver'),pr:.62},lines:[['zoe','What does a bus driver do?'],['leo','A bus driver drives a bus.','excited']]}]},
 prac:{line:'What does a ___ do? Tell me!',items:[{p:JP('pilot'),t:'pilot'},{p:JP('firefighter'),t:'firefighter'},{p:JP('vet'),t:'vet'}],pills:["What does a ___ do?","A pilot flies a plane."]},
 game:{name:'Guess My Job',line:'Guess My Job! Say it, then tap.',ask:'What do I do?',done:'You guessed every job!',w:360,fs:28,
  rounds:['cook','pilot','firefighter','salesperson'].map(j=>({name:j,before:{comp:[[JD[j][0],20,10,160],['q',130,130,60]]},after:JP(j),say:`You're a ${j}!`,lab:j}))},
 talk:{line:'Meet the workers! What does a ___ do?',max:1,strip:["What does a ___ do?","A vet helps animals."],replies:[['leo','Cool!'],['zoe','What does a pilot do?']],
  items:Object.keys(JD).map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Tell me two jobs. What do they do?',items:Object.keys(JD),pills:["What does a ___ do?","A cook makes food."],badges:['cook, bus driver, pilot, firefighter','makes, drives, flies, fights, sells, helps']},
 skills:['Names the four new jobs','Asks "What does a ___ do?"','Says what three workers do: "A cook makes food."','Guesses a job: "You\'re a ___!"'],
 notes:{1:{say:'Ask: "Who can you see? What do they do?" Point to each worker and picture.',does:'Names a job or an action.'},
  2:{say:'Point and say each job. Then the action: "make food", "drive a bus", "fly a plane", "fight fires". Salesperson and vet are review.'},
  3:{say:'Say the s clearly: makes, drives. No grammar talk, just the sentence.'},
  4:{say:'Point to each card: "What does a pilot do?" ("A pilot flies a plane.") Model once if needed.'},
  5:{say:'Point to the picture and give the clue as the worker: "I make food. What do I do?" The child says "You\'re a cook!" and only then taps. Swap: the child gives a clue.',does:'Guesses the job from the clue.'},
  6:{say:'The child interviews the workers: "What does a firefighter do?" You answer as the worker, the child taps them. Then swap.',tips:['Three workers is plenty.']}},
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
