/* =================== SHARED DATA (Unit 6: The Zoo) =================== */
// Zoo drawings live here (not in shared/objects.js) so Unit 5 and Unit 6 never edit the same file.
// Temporary flat art in the house style (FUTURE-ASSETS.md). ZOO.svg('lion') returns a 200 x 200 <svg>. Side views face right.
const ZOO=(function(){
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||6}" fill="${O}"/><circle cx="${x+2}" cy="${y-2}" r="${(r||6)/3}" fill="#fff"/>`;
  const A={
    monkey:`<path d="M128 150q46 6 40-36q-4-22-22-14" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M128 150q46 6 40-36q-4-22-22-14" fill="none" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>`+
      `<ellipse cx="100" cy="140" rx="40" ry="44" fill="#8B5A2B" ${st}/><ellipse cx="100" cy="148" rx="24" ry="28" fill="#F4C99A" ${st}/>`+
      `<path d="M70 176q-6 14 10 14h14M130 176q6 14-10 14h-14" fill="#8B5A2B" ${st}/>`+
      `<path d="M64 120q-24 16-10 40M136 120q24 16 10 40" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M64 120q-24 16-10 40M136 120q24 16 10 40" fill="none" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/>`+
      `<circle cx="50" cy="66" r="20" fill="#F4C99A" ${st}/><circle cx="150" cy="66" r="20" fill="#F4C99A" ${st}/>`+
      `<circle cx="100" cy="64" r="44" fill="#8B5A2B" ${st}/><path d="M68 72q0-26 32-20q32-6 32 20q0 30-32 32q-32-2-32-32z" fill="#F4C99A" ${st}/>`+
      eye(86,64,6)+eye(114,64,6)+`<path d="M94 80h12M88 90q12 10 24 0" fill="none" ${s3}/>`,
    elephant:`<path d="M34 96q-16 20-10 40" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`+
      `<rect x="44" y="128" width="24" height="50" rx="8" fill="#8C97A6" ${st}/><rect x="110" y="128" width="24" height="50" rx="8" fill="#8C97A6" ${st}/>`+
      `<ellipse cx="92" cy="110" rx="62" ry="46" fill="#9AA5B4" ${st}/>`+
      `<rect x="62" y="132" width="24" height="48" rx="8" fill="#9AA5B4" ${st}/><rect x="126" y="132" width="24" height="48" rx="8" fill="#9AA5B4" ${st}/>`+
      `<path d="M168 88q14 30 6 60q-4 12 8 14" fill="none" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M168 88q14 30 6 60q-4 12 8 14" fill="none" stroke="#9AA5B4" stroke-width="12" stroke-linecap="round"/>`+
      `<circle cx="156" cy="70" r="34" fill="#9AA5B4" ${st}/><path d="M136 46q-36-6-36 28q0 30 34 30q8-30 2-58z" fill="#B9C2CE" ${st}/>`+eye(166,64,5)+
      `<path d="M170 96q14 4 22-6" fill="none" stroke="#FDF1EA" stroke-width="7" stroke-linecap="round"/><path d="M170 96q14 4 22-6" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`,
    tiger:`<path d="M40 96q-26-6-28-36" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M40 96q-26-6-28-36" fill="none" stroke="#FF8C1A" stroke-width="6" stroke-linecap="round"/>`+
      `<rect x="44" y="132" width="18" height="44" rx="7" fill="#FF8C1A" ${st}/><rect x="120" y="132" width="18" height="44" rx="7" fill="#FF8C1A" ${st}/>`+
      `<rect x="34" y="80" width="114" height="66" rx="33" fill="#FF8C1A" ${st}/>`+
      `<rect x="66" y="132" width="18" height="44" rx="7" fill="#FF8C1A" ${st}/><rect x="98" y="132" width="18" height="44" rx="7" fill="#FF8C1A" ${st}/>`+
      `<path d="M70 82v18M90 82v22M110 82v18M56 86l6 14" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`+
      `<circle cx="134" cy="54" r="12" fill="#FF8C1A" ${st}/><circle cx="174" cy="54" r="12" fill="#FF8C1A" ${st}/>`+
      `<circle cx="154" cy="80" r="32" fill="#FF8C1A" ${st}/><path d="M154 50v12M140 54l4 10M168 54l-4 10" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`+
      `<ellipse cx="154" cy="96" rx="18" ry="12" fill="#FDF1EA" ${s3}/>`+eye(143,78,5)+eye(166,78,5)+`<path d="M150 90h8l-4 5z" fill="${O}" ${s3}/>`,
    bear:`<rect x="40" y="130" width="22" height="44" rx="8" fill="#7A4A2A" ${st}/><rect x="114" y="130" width="22" height="44" rx="8" fill="#7A4A2A" ${st}/>`+
      `<ellipse cx="92" cy="114" rx="64" ry="44" fill="#7A4A2A" ${st}/>`+
      `<rect x="66" y="134" width="22" height="42" rx="8" fill="#7A4A2A" ${st}/><rect x="134" y="134" width="22" height="42" rx="8" fill="#7A4A2A" ${st}/>`+
      `<circle cx="134" cy="50" r="13" fill="#7A4A2A" ${st}/><circle cx="178" cy="54" r="13" fill="#7A4A2A" ${st}/>`+
      `<circle cx="154" cy="80" r="34" fill="#7A4A2A" ${st}/><ellipse cx="164" cy="94" rx="18" ry="13" fill="#D9A877" ${s3}/>`+
      eye(146,74,5)+eye(172,74,5)+`<ellipse cx="166" cy="88" rx="6" ry="4" fill="${O}"/>`,
    kangaroo:`<path d="M70 150q-40 0-56 34" fill="none" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M70 150q-40 0-56 34" fill="none" stroke="#D9955A" stroke-width="10" stroke-linecap="round"/>`+
      `<path d="M66 178h56q10 0 8 10h-70z" fill="#D9955A" ${st}/>`+
      `<path d="M80 60q-20 40-16 80q4 30 30 34q34 2 34-36q0-50-22-80z" fill="#D9955A" ${st}/><ellipse cx="104" cy="130" rx="18" ry="26" fill="#F4C99A" ${s3}/>`+
      `<path d="M118 100q16 8 20 22M110 96q14 12 14 26" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M118 100q16 8 20 22M110 96q14 12 14 26" fill="none" stroke="#D9955A" stroke-width="5" stroke-linecap="round"/>`+
      `<path d="M92 34l-8-30q14 4 16 28zM108 34l4-30q12 10 2 32z" fill="#D9955A" ${st}/>`+
      `<path d="M86 50q0-22 22-20q34 4 40 24q-4 12-28 12q-30 6-34-16z" fill="#D9955A" ${st}/>`+eye(108,44,5)+`<ellipse cx="146" cy="54" rx="5" ry="4" fill="${O}"/>`,
    penguin:`<ellipse cx="100" cy="108" rx="52" ry="72" fill="#24304A" ${st}/><ellipse cx="100" cy="122" rx="34" ry="54" fill="#FDF1EA" ${s3}/>`+
      `<path d="M50 96q-20 30-6 54q10-20 12-42z" fill="#24304A" ${st}/><path d="M150 96q20 30 6 54q-10-20-12-42z" fill="#24304A" ${st}/>`+
      `<path d="M72 178q-4 10 10 10h14v-12zM128 178q4 10-10 10h-14v-12z" fill="#FF8C1A" ${st}/>`+
      eye(86,64,6)+eye(114,64,6)+`<path d="M90 78h20l-10 12z" fill="#FF8C1A" ${s3}/><circle cx="76" cy="86" r="6" fill="#FF8FB8" opacity=".7"/><circle cx="124" cy="86" r="6" fill="#FF8FB8" opacity=".7"/>`,
    snake:`<path d="M30 170q-10-30 30-30h60q36 0 30-30t-40-26h-34" fill="none" stroke="${O}" stroke-width="30" stroke-linecap="round"/>`+
      `<path d="M30 170q-10-30 30-30h60q36 0 30-30t-40-26h-34" fill="none" stroke="#3FA34D" stroke-width="20" stroke-linecap="round"/>`+
      `<path d="M50 140v0M86 140v0M120 138v0M146 112v0M130 88v0" stroke="#9ED36A" stroke-width="9" stroke-linecap="round"/>`+
      `<ellipse cx="60" cy="80" rx="34" ry="24" fill="#3FA34D" ${st}/>`+eye(56,72,5)+eye(76,72,5)+
      `<path d="M30 86q-14 2-18 8M14 94l-6 0M14 94l-4 6" fill="none" stroke="#E53935" stroke-width="4" stroke-linecap="round"/><path d="M40 90q12 6 24 2" fill="none" ${s3}/>`,
    giraffe:`<rect x="56" y="140" width="14" height="50" rx="5" fill="#FFC83D" ${st}/><rect x="118" y="140" width="14" height="50" rx="5" fill="#FFC83D" ${st}/>`+
      `<rect x="44" y="110" width="104" height="48" rx="24" fill="#FFC83D" ${st}/>`+
      `<rect x="74" y="142" width="14" height="50" rx="5" fill="#FFC83D" ${st}/><rect x="134" y="142" width="14" height="50" rx="5" fill="#FFC83D" ${st}/>`+
      `<path d="M124 120l8-84h22l-8 84z" fill="#FFC83D" ${st}/>`+
      `<circle cx="70" cy="128" r="8" fill="#C77A2E"/><circle cx="98" cy="124" r="9" fill="#C77A2E"/><circle cx="84" cy="142" r="6" fill="#C77A2E"/><circle cx="118" cy="136" r="7" fill="#C77A2E"/><circle cx="140" cy="70" r="5" fill="#C77A2E"/><circle cx="137" cy="96" r="6" fill="#C77A2E"/>`+
      `<path d="M38 124q-14 10-10 30" fill="none" ${s3}/>`+
      `<path d="M140 12v12M156 12v12" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="10" r="5" fill="#C77A2E" ${s3}/><circle cx="156" cy="10" r="5" fill="#C77A2E" ${s3}/>`+
      `<path d="M134 26q0-8 14-8q32 0 40 18q0 14-18 14h-22q-14 0-14-24z" fill="#FFC83D" ${st}/>`+eye(152,32,5)+`<circle cx="184" cy="40" r="3" fill="${O}"/>`,
    lion:`<path d="M40 100q-24 4-26-24" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M40 100q-24 4-26-24" fill="none" stroke="#E0A84E" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="72" r="9" fill="#8B4A1E" ${s3}/>`+
      `<rect x="44" y="132" width="18" height="44" rx="7" fill="#E0A84E" ${st}/><rect x="112" y="132" width="18" height="44" rx="7" fill="#E0A84E" ${st}/>`+
      `<rect x="34" y="84" width="110" height="62" rx="31" fill="#E0A84E" ${st}/>`+
      `<rect x="64" y="134" width="18" height="44" rx="7" fill="#E0A84E" ${st}/><rect x="94" y="134" width="18" height="44" rx="7" fill="#E0A84E" ${st}/>`+
      `<path d="M150 30l10 14 14-8 2 16 16 2-8 14 12 10-14 8 6 16-16 0-2 16-14-8-10 14-8-14-14 8-2-16-16 0 6-16-14-8 12-10-8-14 16-2 2-16 14 8z" fill="#8B4A1E" ${st}/>`+
      `<circle cx="150" cy="80" r="28" fill="#E0A84E" ${st}/>`+eye(140,76,5)+eye(162,76,5)+`<ellipse cx="151" cy="92" rx="14" ry="10" fill="#FDF1EA" ${s3}/><path d="M147 88h8l-4 4z" fill="${O}" ${s3}/>`,
    zebra:`<path d="M40 96q-20 6-20 34" fill="none" ${st}/><path d="M18 128l4 14 6-12z" fill="${O}"/>`+
      `<rect x="44" y="132" width="16" height="50" rx="6" fill="#fff" ${st}/><rect x="114" y="132" width="16" height="50" rx="6" fill="#fff" ${st}/>`+
      `<rect x="34" y="86" width="112" height="58" rx="29" fill="#fff" ${st}/>`+
      `<rect x="64" y="134" width="16" height="50" rx="6" fill="#fff" ${st}/><rect x="94" y="134" width="16" height="50" rx="6" fill="#fff" ${st}/>`+
      `<path d="M60 88q6 24 0 52M80 87q8 28 0 56M100 87q8 28 0 56M120 88q8 24 0 52M50 150h10M70 154h10M98 154h10M118 150h10M50 166h10M70 170h10M98 170h10M118 166h10" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`+
      `<path d="M120 96l16-50h26l-6 58z" fill="#fff" ${st}/><path d="M130 82h24M136 66h22" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`+
      `<path d="M118 94l14-52q4-8 10-6l-14 54z" fill="${O}" ${s3}/>`+
      `<path d="M150 32l2-16 10 12z" fill="#fff" ${st}/>`+
      `<path d="M140 46q0-20 22-18q20 2 30 22q6 16-8 20h-30q-14-4-14-24z" fill="#fff" ${st}/><path d="M152 34q4 6 2 14M166 32q2 8 0 16" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M180 52q10 0 12 8q0 10-10 10h-6z" fill="#3B3B3B" ${s3}/>`+eye(170,46,5),
    // Places (tree, rock, water, box) and a zookeeper.
    tree:`<rect x="88" y="110" width="26" height="84" rx="6" fill="#8B5A2B" ${st}/><path d="M100 18q46 0 54 40q36 10 26 52q-10 28-54 24h-58q-48 2-52-30q-4-36 30-44q8-42 54-42z" fill="#3FA34D" ${st}/><path d="M56 70q10-8 20-2M120 54q12-6 22 2M96 104q10-6 22 0" fill="none" stroke="#2C7A37" stroke-width="5" stroke-linecap="round"/>`,
    rock:`<path d="M14 176q-4-60 40-92q30-24 70-10q46 16 62 60q8 30-6 42z" fill="#A7A9B4" ${st}/><path d="M60 106q20-14 40-8M120 98q22 10 30 30" fill="none" stroke="#C9CBD3" stroke-width="7" stroke-linecap="round"/>`,
    water:`<ellipse cx="100" cy="146" rx="94" ry="40" fill="#8EC5F0" ${st}/><ellipse cx="100" cy="146" rx="74" ry="26" fill="#5FA8E6"/><path d="M40 140q12-8 24 0t24 0M110 154q12-8 24 0t24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    box:`<path d="M26 82h148v100H26z" fill="#E1A86A" ${st}/><path d="M26 82l20-26h108l20 26" fill="#C98B4E" ${st}/><path d="M26 116h148M26 150h148M60 82v100M140 82v100" stroke="#A86B34" stroke-width="5"/><path d="M26 82h148v100H26z" fill="none" ${st}/>`,
    bench:`<rect x="30" y="118" width="14" height="66" rx="4" fill="#8B5A2B" ${st}/><rect x="156" y="118" width="14" height="66" rx="4" fill="#8B5A2B" ${st}/><rect x="14" y="56" width="172" height="20" rx="6" fill="#C98B4E" ${st}/><rect x="40" y="76" width="10" height="34" fill="#8B5A2B" ${st}/><rect x="150" y="76" width="10" height="34" fill="#8B5A2B" ${st}/><rect x="10" y="104" width="180" height="22" rx="6" fill="#E1A86A" ${st}/>`,
    keeper:`<path d="M30 200q0-62 70-62t70 62z" fill="#5B8C3A" ${st}/><path d="M84 140l16 22 16-22" fill="#FDF1EA" ${st}/><rect x="120" y="160" width="26" height="20" rx="4" fill="#FFC83D" ${s3}/>`+
      `<circle cx="100" cy="92" r="42" fill="#E8A86E" ${st}/><path d="M58 70q4-40 42-40t42 40z" fill="#5B8C3A" ${st}/><path d="M138 70h34q4 0 0 8h-34z" fill="#3F6B27" ${st}/>`+
      eye(86,94,5)+eye(114,94,5)+`<path d="M86 112q14 12 28 0" fill="none" ${s3}/><circle cx="74" cy="108" r="6" fill="#FF8FB8" opacity=".6"/><circle cx="126" cy="108" r="6" fill="#FF8FB8" opacity=".6"/>`,
    // Zoo map marker: the teacher's explorer hat.
    hat:`<ellipse cx="100" cy="140" rx="86" ry="26" fill="#C98B4E" ${st}/><path d="M50 136q0-76 50-76t50 76z" fill="#E1A86A" ${st}/><path d="M52 122q48 14 96 0" fill="none" stroke="#5B8C3A" stroke-width="12"/>`,
    // Gestures for the Lesson 3 phrases.
    g_where:`<circle cx="84" cy="84" r="50" fill="#BFE2FF" ${st}/><path d="M120 120l52 52" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M120 120l52 52" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/><path d="M70 66q0-18 16-18t16 16q0 12-14 18v10" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/><circle cx="88" cy="112" r="5" fill="${O}"/>`,
    g_idk:`<path d="M30 130q6-40 30-60M170 130q-6-40-30-60" fill="none" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M30 130q6-40 30-60M170 130q-6-40-30-60" fill="none" stroke="#E8A86E" stroke-width="9" stroke-linecap="round"/><circle cx="60" cy="64" r="16" fill="#E8A86E" ${st}/><circle cx="140" cy="64" r="16" fill="#E8A86E" ${st}/><circle cx="100" cy="130" r="40" fill="#FFC83D" ${st}/><path d="M86 120q0-14 14-14t14 12q0 10-12 14v8" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/><circle cx="102" cy="152" r="4" fill="${O}"/>`,
    g_excuse:`<g transform="rotate(-12 100 120)"><path d="M60 186V96q0-8 8-8t8 8v-46q0-10 10-10t10 10v40-56q0-10 10-10t10 10v56-44q0-10 10-10t10 10v54-30q0-10 10-10t10 10v76q0 50-50 50z" fill="#E8A86E" ${st}/></g><path d="M150 40q16 6 20 22M160 18q26 10 32 38M40 60q-14 10-14 26" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round"/>`,
    g_sorry:`<path d="M100 176q-74-42-74-94q0-36 36-36q26 0 38 26q12-26 38-26q36 0 36 36q0 52-74 94z" fill="#FF8FB8" ${st}/><path d="M60 78q2-14 16-16" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    g_ok:`<path d="M48 96h30l20-50q4-12 16-8q10 4 8 18l-6 40h40q16 0 14 16l-10 52q-2 12-16 12H78l-30-4z" fill="#E8A86E" ${st}/><rect x="22" y="92" width="34" height="90" rx="8" fill="#5FA8E6" ${st}/>`,
    g_look:`<ellipse cx="100" cy="100" rx="80" ry="48" fill="#fff" ${st}/><circle cx="100" cy="100" r="30" fill="#5FA8E6" ${st}/><circle cx="100" cy="100" r="13" fill="${O}"/><circle cx="108" cy="92" r="6" fill="#fff"/>`,
    g_wait:`<path d="M60 186V96q0-8 8-8t8 8v-46q0-10 10-10t10 10v40-56q0-10 10-10t10 10v56-44q0-10 10-10t10 10v54-30q0-10 10-10t10 10v76q0 50-50 50z" fill="#E8A86E" ${st}/>`,
    yes:`<circle cx="100" cy="100" r="80" fill="#29965C" ${st}/><path d="M60 102l28 28 54-60" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,
    no:`<circle cx="100" cy="100" r="80" fill="#E5533A" ${st}/><path d="M66 66l68 68M134 66l-68 68" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`,
  };
  const PL={monkey:'monkeys',elephant:'elephants',tiger:'tigers',bear:'bears',kangaroo:'kangaroos',penguin:'penguins',snake:'snakes',giraffe:'giraffes',lion:'lions',zebra:'zebras'};
  return {svg:(k,extra)=>`<svg viewBox="0 0 200 200" aria-hidden="true"${extra?' '+extra:''}>${A[k]||''}</svg>`,has:k=>!!A[k],pl:k=>PL[k]||k+'s',
    a:k=>(/^[aeiou]/.test(k)?'an ':'a ')+k};
})();
const ANI1=['monkey','elephant','tiger','bear','kangaroo','penguin']; // Lesson 1
const ANI2=['snake','giraffe','lion','zebra'];                       // Lesson 2 (new)
const ANIALL=ANI1.concat(ANI2);
const PLACES=['tree','rock','water','box','bench'];
const MOVES=['run','hop','swim','walk'];
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const PLW=k=>ZOO.pl(k),AW=k=>ZOO.a(k),CAPW=s=>s.charAt(0).toUpperCase()+s.slice(1);
// Zoo backdrop: sky, hills, grass, fence, path, trees, bushes. No words.
function zooBg(add){add(`<div class="room"><svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">
  <rect width="1600" height="816" fill="#CFEAFB"/><circle cx="1420" cy="110" r="56" fill="#FFE27A"/>
  <path d="M120 120q30-30 70-6q30-14 50 10h-120zM980 90q30-30 70-6q30-14 50 10h-120z" fill="#fff"/>
  <path d="M0 470q240-150 520-40t560-20q300-110 520 20v386H0z" fill="#A8D98C"/>
  <rect y="520" width="1600" height="296" fill="#8FCB6E"/>
  <path d="M0 520h1600" stroke="#1A1A1A" stroke-width="5" opacity=".35"/>
  ${Array.from({length:33},(_,i)=>`<rect x="${i*50+8}" y="470" width="14" height="70" rx="6" fill="#C98B4E" stroke="#1A1A1A" stroke-width="3"/>`).join('')}
  <path d="M0 490h1600M0 522h1600" stroke="#A86B34" stroke-width="8"/>
  <path d="M560 816q60-160 240-200t260-100" fill="none" stroke="#F2D9A6" stroke-width="110" stroke-linecap="round"/>
  <g transform="translate(40 300) scale(1.1)">${ZOO.svg('tree').replace(/<\/?svg[^>]*>/g,'')}</g>
  <g transform="translate(1390 330) scale(.95)">${ZOO.svg('tree').replace(/<\/?svg[^>]*>/g,'')}</g>
  <ellipse cx="330" cy="560" rx="90" ry="46" fill="#3FA34D" stroke="#1A1A1A" stroke-width="5"/><ellipse cx="1240" cy="580" rx="80" ry="40" fill="#3FA34D" stroke="#1A1A1A" stroke-width="5"/>
  </svg></div>`);}
// An animal (or place) you can tap. o: hl, ok, dim, hide, lab (shows the word), id, attr, sil (dark shape), flip, cls, z, pop.
function ani(k,x,y,w,o){o=o||{};return `<div class="ani${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.hide?' hide':''}${o.sil?' sil':''}${o.flip?' flip':''}${o.cls?' '+o.cls:''}${o.pop&&fresh(o.pop)?' pop':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${w}px${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}><div class="aw">${ZOO.svg(k)}</div>${o.lab?`<span class="lab">${T(o.lab===true?k:o.lab)}</span>`:''}</div>`;}
// A word card with an animal. Label hidden while the child must listen (o.nolab).
function aCard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||40}px"${o.attr?' '+o.attr:''}>${ZOO.svg(o.icon||k)}${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(o.t||k)}</span>`}</div>`;}
// A centred sentence frame. html may contain GAP.
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
function faceDot(c,x,y,s,e){return `<div class="fdot" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"><img src="${faceImg(c,e)}" alt=""></div>`;}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(`<div class="obj ocard${on?' hl pop':' dim'}" style="left:1380px;top:${160+i*200}px;width:120px;height:120px">${(ZOO.has(b.k)?ZOO.svg(b.k):CSObj.svg(b.k))}</div>`);if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Where an animal sits for "in / on / under" the tree, rock, water or box. Returns the animal html at that place (pw = place width).
function placeScene(place,x,y,pw,animals,o){o=o||{};let s=`<div class="ani place${o.hlp?' hl':''}" style="left:${x}px;top:${y}px;width:${pw}px;height:${pw}px;z-index:2"${o.pattr?' '+o.pattr:''}><div class="aw">${ZOO.svg(place)}</div></div>`;
  const prep=o.prep;if(!animals||!animals.length||!prep)return s;
  const n=animals.length,aw=pw*(n>1?.42:.5);
  animals.forEach((k,i)=>{const off=n>1?(i?.14:-.14)*pw:0;let ax=x+pw/2-aw/2+off,ay,z=3,cls='';
    if(place==='tree'){ay=prep==='in'?y+pw*.06:y+pw*.6;}
    else if(place==='rock')ay=y+pw*.42-aw*.9;
    else if(place==='water'){ay=y+pw*.26;}
    else if(place==='box'){if(prep==='in'){ay=y+pw*.04;}else ay=y+pw*.40-aw*.88;}
    else if(place==='bench'){if(prep==='on')ay=y+pw*.54-aw*.92;else{const a2=pw*(n>1?.3:.38);ax=x+pw/2-a2/2+off*.9;ay=y+pw*.93-a2;s+=`<div class="ani" style="left:${ax}px;top:${ay}px;width:${a2}px;height:${a2}px;z-index:1"><div class="aw">${ZOO.svg(k)}</div></div>`;return;}}
    s+=`<div class="ani${cls?' '+cls:''}${o.hla?' hl':''}" style="left:${ax}px;top:${ay}px;width:${aw}px;height:${aw}px;z-index:${z}"><div class="aw">${ZOO.svg(k)}</div></div>`;});
  if(place==='box'&&prep==='in')s+=`<div class="ani" style="left:${x}px;top:${y}px;width:${pw}px;height:${pw}px;z-index:4;clip-path:inset(56% 0 0 0);pointer-events:none"><div class="aw">${ZOO.svg('box')}</div></div>`;
  if(place==='water')s+=`<div class="ani" style="left:${x}px;top:${y}px;width:${pw}px;height:${pw}px;z-index:4;clip-path:inset(70% 0 0 0);pointer-events:none"><div class="aw">${ZOO.svg('water')}</div></div>`;
  return s;}
// Allowed in / on / under for each place (only clear pictures).
const PREPS={tree:['in','under'],rock:['on'],water:['in'],box:['in','on'],bench:['on','under']};
const LOCS=[].concat(...PLACES.map(p=>PREPS[p].map(r=>r+'_'+p)));
const locT=l=>{const [r,p]=l.split('_');return `${r} the ${p}`;};
// Teacher response guidance (Jaypee's Unit 6 brief): expand, recast, keep it simple, never test facts.
const GUIDE_U6=[['"Monkey!"','"Yes! It\'s a monkey." Accept the word, expand it.'],['"Lion. Like."','"You like lions! Me too!" Expand a preference into a sentence.'],['"Zebra tree."','"The zebra is under the tree." Recast with a clear position.'],['"Yes."','"Yes, they can! They can swim." Accept it, model the full answer.'],['Unsure about an animal fact','Make it a pretend choice: "In our game, can bears hop?"'],['Silence or unsure','Offer a choice, a gesture or a sentence starter. Give wait time.']];
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
