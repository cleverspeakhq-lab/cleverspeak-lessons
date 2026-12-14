/* =================== SHARED DATA (Unit 5: The Park) =================== */
// All Unit 5 drawings live here (not in shared/objects.js) so the park art stays with this unit.
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const NATURE=['flower','tree','rock','river','hill','lake'];   // Lesson 1
const ACTS=['soccer','rope','kite','bike'];                     // Lesson 2
const BUGS=['turtle','frog','spider','ant'];                     // Lesson 4
const NUMW=['zero','one','two','three','four','five'];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pl=(n,w)=>n===1?w:w+'s';
const qty=(n,w)=>NUMW[n]+' '+pl(n,w); // "two frogs"
// Words shown and spoken. Actions are the whole phrase ("ride a bike").
const PW={flower:'flower',tree:'tree',rock:'rock',river:'river',hill:'hill',lake:'lake',soccer:'play soccer',rope:'jump rope',kite:'fly a kite',bike:'ride a bike',
  turtle:'turtle',frog:'frog',spider:'spider',ant:'ant',kiteobj:'kite',help:'help'};
const PWD=k=>PW[k]||k;
const anA=k=>(/^[aeiou]/.test(PWD(k))?'an ':'a ')+PWD(k);
const O5='#1A1A1A';
const st5=`stroke="${O5}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
// Park drawings, 200 x 200 view box, house style: flat colours, dark outline, rounded shapes. No words.
const PARK={
  flower:`<path d="M100 104v80" stroke="${O5}" stroke-width="12" stroke-linecap="round"/><path d="M100 104v80" stroke="#2EA44F" stroke-width="6" stroke-linecap="round"/>
    <path d="M100 160q-40-6-48-34q30-2 48 30zM100 150q36-10 46-36q-30 0-46 32z" fill="#7CC35A" ${st5}/>
    ${[0,72,144,216,288].map(a=>`<ellipse cx="100" cy="58" rx="22" ry="30" transform="rotate(${a} 100 86)" fill="#FF8FB8" ${st5}/>`).join('')}
    <circle cx="100" cy="86" r="20" fill="#FFC83D" ${st5}/>`,
  tree:`<rect x="86" y="112" width="28" height="74" rx="6" fill="#A86B34" ${st5}/><path d="M100 150l-18-16M100 138l16-14" stroke="${O5}" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 126q-40-4-36-40q2-30 32-34q6-34 44-36q38 2 44 36q30 4 32 34q4 36-36 40z" fill="#2EA44F" ${st5}/>
    <path d="M58 80q4-18 22-20M118 50q14 2 20 14" stroke="#7CC35A" stroke-width="8" fill="none" stroke-linecap="round"/>
`,
  rock:`<path d="M24 160q-6-44 26-70q26-36 66-30q46 6 58 52q10 34-8 50z" fill="#9AA3B2" ${st5}/>
    <path d="M62 100q14-18 34-20M120 120q16 4 24 20" stroke="#C9CED6" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M18 164h168" stroke="${O5}" stroke-width="6" stroke-linecap="round"/><path d="M40 164q6-12 14-2M150 164q6-12 14 0" stroke="#2EA44F" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  river:`<path d="M62 10q-34 50 6 92t-24 88h72q44-48 6-90t28-90z" fill="#3FA2E8" ${st5}/>
    <path d="M78 46q8 6 16 0M86 106q8 6 16 0M70 158q8 6 16 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M20 60l6-12 6 12M150 130l6-12 6 12M28 170l6-12 6 12" stroke="#2EA44F" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="160" cy="56" r="8" fill="#FFC83D" ${st5} stroke-width="3"/>`,
  hill:`<path d="M6 176q40-130 94-130t94 130z" fill="#5DB84A" ${st5}/><path d="M60 100q20-30 40-34" stroke="#9ED36A" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M100 176q-6-40 10-70q8-16 0-30" stroke="#E8C08A" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M140 150l6-12 6 12M48 160l6-12 6 12" stroke="#2E7D32" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  lake:`<ellipse cx="100" cy="118" rx="94" ry="58" fill="#7CC35A" ${st5}/><ellipse cx="100" cy="118" rx="78" ry="44" fill="#3FA2E8" ${st5}/>
    <path d="M60 110q10 6 20 0M110 132q10 6 20 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="136" cy="104" rx="16" ry="8" fill="#2EA44F" ${st5} stroke-width="3"/>
    <path d="M22 96v-34M30 100v-44M38 98v-30" stroke="#2EA44F" stroke-width="5" stroke-linecap="round"/><path d="M30 56v-14" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/>`,
  turtle:`<path d="M40 140l-10 22h22zM118 140l10 22h-22z" fill="#7CC35A" ${st5}/>
    <path d="M14 140q0-78 68-78t68 78z" fill="#2E8B57" ${st5}/><path d="M42 140l16-46h48l16 46M82 62v32" stroke="#1F6B42" stroke-width="5" fill="none"/>
    <path d="M10 140h144" stroke="${O5}" stroke-width="6" stroke-linecap="round"/>
    <path d="M146 126q6-24 26-24q18 0 18 18t-20 18q-14 0-24-12z" fill="#7CC35A" ${st5}/><circle cx="174" cy="114" r="4" fill="${O5}"/><path d="M168 126q6 4 12 0" stroke="${O5}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  frog:`<ellipse cx="100" cy="128" rx="66" ry="46" fill="#5DB84A" ${st5}/>
    <circle cx="68" cy="72" r="24" fill="#5DB84A" ${st5}/><circle cx="132" cy="72" r="24" fill="#5DB84A" ${st5}/>
    <circle cx="68" cy="72" r="13" fill="#fff" ${st5} stroke-width="3"/><circle cx="132" cy="72" r="13" fill="#fff" ${st5} stroke-width="3"/><circle cx="70" cy="74" r="6" fill="${O5}"/><circle cx="134" cy="74" r="6" fill="${O5}"/>
    <path d="M66 118q34 26 68 0" stroke="${O5}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="60" cy="130" r="8" fill="#FF8FB8"/><circle cx="140" cy="130" r="8" fill="#FF8FB8"/>
    <path d="M40 168q-14 8-6 16h30M160 168q14 8 6 16h-30" fill="#7CC35A" ${st5}/>`,
  spider:`<path d="M100 28v44" stroke="${O5}" stroke-width="3"/>
    ${[-1,1].map(s=>[[-30,-26],[-36,-4],[-36,20],[-26,40]].map(([dx,dy],i)=>`<path d="M${100+s*20} ${112+i*6}q${s*-dx*.6} ${dy-14} ${s*-dx} ${dy}" stroke="${O5}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')).join('')}
    <ellipse cx="100" cy="128" rx="34" ry="30" fill="#3A3A4A" ${st5}/><circle cx="100" cy="88" r="24" fill="#3A3A4A" ${st5}/>
    <circle cx="90" cy="86" r="8" fill="#fff"/><circle cx="110" cy="86" r="8" fill="#fff"/><circle cx="91" cy="88" r="4" fill="${O5}"/><circle cx="111" cy="88" r="4" fill="${O5}"/>
    <path d="M90 100q10 7 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  ant:`<path d="M70 120l-16 30M100 120l0 34M130 120l16 30M70 116l-22-14M130 116l22-14" stroke="${O5}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="150" cy="104" rx="30" ry="24" fill="#B5462E" ${st5}/><ellipse cx="100" cy="112" rx="20" ry="16" fill="#B5462E" ${st5}/><circle cx="56" cy="98" r="22" fill="#B5462E" ${st5}/>
    <path d="M48 78q-8-26-24-28M60 78q0-26 12-34" stroke="${O5}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="94" r="6" fill="#fff"/><circle cx="47" cy="95" r="3" fill="${O5}"/><path d="M40 106q8 5 14 0" stroke="${O5}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  soccer:`<path d="M96 30h96v100H96" fill="none" stroke="${O5}" stroke-width="8" stroke-linejoin="round"/><path d="M110 30v100M126 30v100M142 30v100M158 30v100M174 30v100M96 50h96M96 70h96M96 90h96M96 110h96" stroke="#C9CED6" stroke-width="3"/>
    <path d="M96 30h96v100H96z" fill="none" stroke="${O5}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="62" cy="140" r="42" fill="#fff" ${st5}/><path d="M62 124l15 11-6 18h-18l-6-18z" fill="${O5}"/><path d="M62 124v-16M77 135l14-5M71 153l9 13M53 153l-9 13M47 135l-14-5" stroke="${O5}" stroke-width="4"/>
    <path d="M10 186h180" stroke="#2EA44F" stroke-width="8" stroke-linecap="round"/>`,
  rope:`<path d="M40 150q-20-150 60-150t60 150" fill="none" stroke="${O5}" stroke-width="10" stroke-linecap="round"/><path d="M40 150q-20-150 60-150t60 150" fill="none" stroke="#FF8FB8" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 10"/>
    <rect x="28" y="146" width="24" height="44" rx="10" fill="#FFC83D" ${st5}/><rect x="148" y="146" width="24" height="44" rx="10" fill="#FFC83D" ${st5}/>`,
  kite:`<path d="M128 92q20 40 0 70t-60 30" fill="none" stroke="${O5}" stroke-width="3"/><rect x="56" y="178" width="26" height="18" rx="6" fill="#C98B4E" ${st5}/>
    <path d="M128 12l40 44-40 44-40-44z" fill="#E53935" ${st5}/><path d="M128 12v88M88 56h80" stroke="${O5}" stroke-width="4"/><path d="M128 12l40 44h-40z" fill="#FFC83D"/><path d="M128 56v44l-40-44z" fill="#2467C9"/><path d="M128 12l40 44-40 44-40-44z" fill="none" ${st5}/>
    <path d="M128 100q-14 12 0 22t-4 24" fill="none" stroke="${O5}" stroke-width="3"/><path d="M122 112l-12-4v10zM132 112l12-4v10z" fill="#FFC83D" stroke="${O5}" stroke-width="3" stroke-linejoin="round"/>`,
  bike:`<circle cx="48" cy="136" r="36" fill="#fff" stroke="${O5}" stroke-width="9"/><circle cx="152" cy="136" r="36" fill="#fff" stroke="${O5}" stroke-width="9"/><circle cx="48" cy="136" r="6" fill="${O5}"/><circle cx="152" cy="136" r="6" fill="${O5}"/>
    <path d="M48 136l36-56h60l8 56M84 80l20 56l40-56M104 136h0" fill="none" stroke="#2467C9" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M104 136l-22-62" stroke="#2467C9" stroke-width="9" stroke-linecap="round"/><rect x="66" y="64" width="36" height="12" rx="6" fill="${O5}"/>
    <path d="M144 80l-6-26h22" fill="none" stroke="${O5}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  help:`<path d="M48 176L92 112" stroke="${O5}" stroke-width="46" stroke-linecap="round"/><path d="M48 176L92 112" stroke="#F4C99A" stroke-width="34" stroke-linecap="round"/>
    <path d="M154 24L110 88" stroke="${O5}" stroke-width="46" stroke-linecap="round"/><path d="M154 24L110 88" stroke="#C98B4E" stroke-width="34" stroke-linecap="round"/>
    <ellipse cx="101" cy="100" rx="38" ry="28" transform="rotate(-38 101 100)" fill="#F4C99A" ${st5}/><path d="M86 84l24 24M96 76l24 24" stroke="${O5}" stroke-width="4" stroke-linecap="round"/>
    <path d="M158 132l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#FFC83D" stroke="${O5}" stroke-width="3" stroke-linejoin="round"/><path d="M40 40l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#FFC83D" stroke="${O5}" stroke-width="3" stroke-linejoin="round" transform="scale(.8) translate(10 10)"/>`,
  goal:`<path d="M20 40h160v130H20" fill="#fff" fill-opacity=".6" stroke="${O5}" stroke-width="10" stroke-linejoin="round"/><path d="M44 40v130M68 40v130M92 40v130M116 40v130M140 40v130M164 40v130M20 66h160M20 92h160M20 118h160M20 144h160" stroke="#C9CED6" stroke-width="3"/><path d="M20 170V40h160v130" fill="none" stroke="${O5}" stroke-width="10" stroke-linejoin="round"/>`,
  sball:`<circle cx="100" cy="100" r="70" fill="#fff" ${st5}/><path d="M100 76l24 17-9 28H85l-9-28z" fill="${O5}"/><path d="M100 76V40M124 93l32-10M115 121l20 26M85 121l-20 26M76 93l-32-10" stroke="${O5}" stroke-width="5"/>`,
  can:`<circle cx="100" cy="100" r="84" fill="#29965C" ${st5}/><path d="M58 102l28 28 56-60" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  cant:`<circle cx="100" cy="100" r="84" fill="#7A8AA6" ${st5}/><path d="M66 66l68 68M134 66l-68 68" stroke="#fff" stroke-width="20" stroke-linecap="round"/>`,
  net:`<path d="M40 190L110 90" stroke="#8B5A2B" stroke-width="14" stroke-linecap="round"/><path d="M40 190L110 90" stroke="${O5}" stroke-width="3" stroke-linecap="round" opacity=".4"/>
    <ellipse cx="140" cy="62" rx="46" ry="40" fill="#fff" fill-opacity=".5" stroke="${O5}" stroke-width="7"/><path d="M104 50l70 30M110 80l60-44M120 30l40 66M100 66h80" stroke="#7A8AA6" stroke-width="3"/>`,
  ladder:`<path d="M60 10l-20 180M140 10l20 180" stroke="#C98B4E" stroke-width="14" stroke-linecap="round"/><path d="M60 10l-20 180M140 10l20 180" stroke="${O5}" stroke-width="3" opacity=".5"/>
    ${[40,80,120,160].map(y=>`<path d="M${58-y*.11} ${y}h${84+y*.22}" stroke="#A86B34" stroke-width="12" stroke-linecap="round"/>`).join('')}`,
  stick:`<path d="M20 170L180 40" stroke="#8B5A2B" stroke-width="16" stroke-linecap="round"/><path d="M120 90l20 -36M80 122l-12-30" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/><path d="M146 50q14-10 20 2-10 8-20-2z" fill="#7CC35A" ${st5} stroke-width="3"/>`,
  ball:`<circle cx="100" cy="100" r="70" fill="#E53935" ${st5}/><path d="M34 84q66 34 132 0M34 116q66 34 132 0" fill="none" stroke="#fff" stroke-width="13"/>`,
  bag:`<path d="M70 62c0-30 60-30 60 0" fill="none" stroke="${O5}" stroke-width="12" stroke-linecap="round"/><path d="M34 72h132l-10 108a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9z" fill="#EF8A68" ${st5}/><path d="M34 72h132v18H34z" fill="#24366E" ${st5}/>`,
  car:`<path d="M22 130v-26q0-10 10-12l26-4 22-30h54l26 30h14q12 2 14 14v28z" fill="#2467C9" ${st5}/><path d="M86 66h22v26H70zM116 66h18l20 26h-38z" fill="#BFE2FF" ${st5} stroke-width="3"/>
    <circle cx="58" cy="134" r="20" fill="#3A3A4A" ${st5}/><circle cx="150" cy="134" r="20" fill="#3A3A4A" ${st5}/>`,
};
PARK.kiteobj=PARK.kite;
function PK(k,extra){return `<svg viewBox="0 0 200 200" aria-hidden="true"${extra?' '+extra:''}>${PARK[k]||''}</svg>`;}
// The Lesson 3 kite in pieces (sail, two bows, tail, string). Drawn in a 300 x 420 box.
const KP=['sail','bow1','bow2','tail','string'];
const KPW={sail:'kite',bow1:'bow',bow2:'bow',tail:'tail',string:'string'};
const KPART={
  sail:`<path d="M150 20l90 110-90 110-90-110z" fill="#E53935" ${st5}/><path d="M150 20l90 110h-90z" fill="#FFC83D"/><path d="M150 130v110l-90-110z" fill="#2467C9"/><path d="M150 20v220M60 130h180" stroke="${O5}" stroke-width="5"/><path d="M150 20l90 110-90 110-90-110z" fill="none" ${st5} stroke-width="7"/>`,
  tail:`<path d="M150 240q-30 30 0 60t-10 70" fill="none" stroke="${O5}" stroke-width="5" stroke-linecap="round"/>`,
  bow1:`<path d="M146 272l-26-10v22zM154 272l26-10v22z" fill="#2EA44F" stroke="${O5}" stroke-width="4" stroke-linejoin="round"/>`,
  bow2:`<path d="M136 330l-26-10v22zM144 330l26-10v22z" fill="#FF8FB8" stroke="${O5}" stroke-width="4" stroke-linejoin="round"/>`,
  string:`<path d="M150 130q80 60 60 140t40 130" fill="none" stroke="${O5}" stroke-width="3"/><rect x="230" y="384" width="40" height="28" rx="8" fill="#C98B4E" ${st5}/>`,
};
function kiteSvg(have,o){o=o||{};return `<svg viewBox="0 0 300 420" aria-hidden="true">${KP.map(p=>have.includes(p)?KPART[p]:(o.ghost?`<g opacity=".18">${KPART[p]}</g>`:'')).join('')}</svg>`;}
function pieceSvg(p){const box={sail:'50 10 200 240',tail:'110 230 80 150',bow1:'105 250 90 44',bow2:'95 308 90 44',string:'140 120 140 300'}[p];return `<svg viewBox="${box}" aria-hidden="true">${KPART[p]}</svg>`;}
// Park backdrop: sky, sun, clouds, grass, a path. No vocabulary things (they are placed on top) and no words.
function parkBg(add,o){o=o||{};
  let wind='';if(o.wind)for(let i=0;i<5;i++)wind+=`<path class="wnd" style="animation-delay:${-i*.7}s" d="M${120+i*300} ${120+(i%2)*90}q60-24 120 0t120 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>`;
  add(`<div class="room"><svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">
    <rect width="1600" height="816" fill="#BFE2FF"/>${o.sun===false?'':`<circle cx="1480" cy="90" r="54" fill="#FFC83D" stroke="${O5}" stroke-width="5"/>`}
    <path d="M220 110q10-40 50-36q16-30 52-14q40-6 40 30q30 6 22 30H230q-30-2-10-10z" fill="#fff"/><path d="M820 70q10-30 44-28q16-24 46-10q34-4 34 24q24 6 18 24H830q-24-2-10-10z" fill="#fff"/>
    ${wind}
    <path d="M0 400q400-50 800-10t800-10V816H0z" fill="#9ED36A" stroke="${O5}" stroke-width="5"/>
    <path d="M0 520q500-40 1600 0" stroke="#8CC65A" stroke-width="14" fill="none" opacity=".6"/><path d="M0 660q700-50 1600 0" stroke="#8CC65A" stroke-width="14" fill="none" opacity=".6"/>
    <path d="M640 816q40-200 300-410" stroke="#E8C08A" stroke-width="70" fill="none" stroke-linecap="round" opacity="${o.path===false?0:1}"/>
    ${[[90,470],[420,560],[1240,500],[1500,640],[300,760],[1100,770]].map(([x,y])=>`<path d="M${x} ${y}l8-16 8 16 8-14 8 14" stroke="#2EA44F" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
  </svg></div>`);}
// A park thing you can tap. o: hl, ok, dim, hide, lab (true = word), id, attr, q (covered), pop, h.
function pk(k,x,y,w,o){o=o||{};const h=o.h||w;return `<div class="pp${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.hide?' hide':''}${o.pop&&fresh(o.pop)?' pop':''}${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}>${o.q?'<div class="q">?</div>':PK(k,o.svgx)}${o.lab?`<span class="lab">${T(o.labt||PWD(k))}</span>`:''}</div>`;}
// A word card with a picture. Labels hide while a listening game runs (o.nolab).
function wcard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}" id="c_${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||40}px"${o.attr?' '+o.attr:` data-act="c:${k}"`}>${PK(k)}${o.nolab?'':`<span>${T(o.labt||PWD(k))}</span>`}</div>`;}
// n copies of a creature, centred in a box (x,y,w,h). o.sil = dark silhouettes.
function bugGroup(k,n,x,y,w,h,o){o=o||{};const per=o.per||Math.min(n,3),rows=Math.ceil(n/per),s=Math.min(w/per,h/rows)*.9;let out='';
  for(let i=0;i<n;i++){const r=Math.floor(i/per),cI=i%per,inRow=Math.min(per,n-r*per);
    const ix=x+w/2-inRow*s/2+cI*s,iy=y+h/2-rows*s/2+r*s;
    out+=`<div class="gi${o.sil?' sil':''}${o.pop&&fresh(o.pop+'_'+i)?' pop':''}" style="left:${ix}px;top:${iy}px;width:${s}px;height:${s}px${o.z?';z-index:'+o.z:''}">${PK(k)}</div>`;}
  return out;}
// The usual Scene for Lesson 1: where each park feature sits.
const SPOT={hill:{x:20,y:130,w:440,h:320},tree:{x:440,y:190,w:250,h:340},lake:{x:640,y:440,w:380,h:260},river:{x:1030,y:300,w:200,h:420},rock:{x:210,y:560,w:210,h:190},flower:{x:30,y:470,w:150,h:170}};
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
function faceDot(c,x,y,s,o){o=o||{};return `<div class="fdot${o.hl?' hl':''}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"${o.attr?' '+o.attr:''}><img src="${faceImg(c,o.e||'happy')}" alt=""></div>`;}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(`<div class="obj ocard${on?' hl pop':' dim'}" style="left:1380px;top:${160+i*200}px;width:120px;height:120px">${PARK[b.k]?PK(b.k):CSObj.svg(b.k)}</div>`);if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Teacher response guidance (Jaypee's Unit 5 brief): recast, accept real or pretend, keep it reassuring.
const GUIDE_U5=[['"Tree."','"I can see a tree!" Recast as a full sentence. Then "What else?"'],['"Bike."','"I can ride a bike!" Model the full phrase. Real or pretend answers are fine.'],['"Help!"','Respond to it ("Sure! I can help."), then model "Please help me."'],['"Three frog."','"Three frogs!" Recast the plural gently, no correction.'],['Silence or unsure','Offer a choice of two, a gesture or a sentence starter. Give wait time.'],['Answers in their own language','Accept the meaning, then model the English once.']];
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
