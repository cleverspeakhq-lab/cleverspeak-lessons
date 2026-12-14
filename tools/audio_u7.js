// Prints the AUDIO.md section for Unit 7: node tools/audio_u7.js >> AUDIO.md
const fs=require('fs'),path=require('path'),vm=require('vm');const R=path.join(__dirname,'..');
global.window={};require(path.join(R,'shared/objects.js'));
const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
let out=['','## Book 1 Unit 7','','Unit 7 lessons have a **Narrator** (body, face and routine words, clues, prompts and the Lesson 3 story) in American English, with no character on screen. Narrator files start with `narr_`.','Character lines can be said by any of the four friends. Record them for the friend shown on that slide (file `<friend>_<line>.mp3`, for example `isla_whatsthis.mp3`). Any line without a file uses the browser voice.','Lines marked * are the same as an earlier lesson: if you already recorded them there, this lesson uses those files automatically.'];
for(let l=1;l<=4;l++){const id='b1u7l'+l;
  const ctx={CSObj:window.CSObj,console,Math,JSON,Object,Array,String,Number};vm.createContext(ctx);
  vm.runInContext(rd('tools/u2/prelude.js')+'\n'+rd('tools/u7/prelude.js')+'\n'+rd('tools/u7/'+id+'.js')+'\n;this.__L={LINES,LESSON,SHARED_FROM};',ctx);
  const {LINES,LESSON,SHARED_FROM}=ctx.__L;
  out.push('',`## Unit 7 Lesson ${l}: ${LESSON.title} (${id}/audio/)`,'','### Characters (file: `<friend>_<line>.mp3`)','','| Line | File name (Isla example) |','|---|---|');
  for(const [k,v] of Object.entries(LINES))if(!v.who)out.push(`| ${v.t}${SHARED_FROM[k]?' *':''} | \`isla_${k}.mp3\` |`);
  out.push('','### Narrator','','| Line | File name |','|---|---|');
  for(const [k,v] of Object.entries(LINES))if(v.who==='narr')out.push(`| ${v.t} | \`narr_${k}.mp3\` |`);
}
console.log(out.join('\n'));
