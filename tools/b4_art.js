/* =================== BOOK 4 ART (Units 1 to 8, 2026-12-20) =================== */
// Temporary flat drawings in the house style (logged in FUTURE-ASSETS.md "Book 4 Units 1 to 4"): hobbies and talents,
// how-often strips, talent show, past-tense actions, story words, plans and invitations, meeting places, animal body
// parts, habitats, natural places, helping nature; Units 5-8: problems, feelings and needs, help tasks, solutions,
// transport, destinations, journeys, trips, celebrations, party jobs, opinions, retelling, adventure kit and scenes. Book 1 park drawings (tools/u5) and zoo animals (tools/u6) are copied
// in at the top so Book 4 can use them. B2.svg('camera') returns an <svg> (viewBox 200 x 200).
const B4={};
(function(){
const O5='#1A1A1A';
const st5=`stroke="${O5}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
// Park drawings, 200 x 200 view box, house style: flat colours, dark outline, rounded shapes. No words.
const PARK4={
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
const ZOO4=(function(){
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
  /* =================== NEW BOOK 4 DRAWINGS =================== */
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const F='font-family="Fredoka,system-ui,sans-serif" font-weight="700"';
  const g=(x,y,s,inner,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${inner}</g>`;
  const raw=k=>Z[k]!=null?Z[k]:B2.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  const at=(k,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h||w}" viewBox="0 0 200 200">${raw(k)}</svg>`;
  const spark=(x,y,s)=>g(x,y,s||1,`<path d="M0 -16l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#FFC83D" ${s3}/>`);
  const motion=(x,y)=>`<path d="M${x} ${y}h-34M${x-6} ${y+18}h-26M${x} ${y+36}h-34" stroke="#8C97A6" stroke-width="7" stroke-linecap="round"/>`;
  const note=(x,y,s,c)=>g(x,y,s,`<path d="M20 50V6q14 4 18 16" fill="none" ${st} stroke-width="6"/><ellipse cx="12" cy="52" rx="12" ry="9" fill="${c||'#8E44AD'}" ${s3}/>`);
  const ball=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${s3}/>`;
  const Z={};
  // Book 1 park + zoo drawings
  ['flower','tree','river','hill','lake','turtle','frog','spider','ant','bike','kite','soccer'].forEach(k=>{if(PARK4[k])Z[k]=PARK4[k];});
  ['monkey','elephant','tiger','bear','kangaroo','penguin','snake','giraffe','lion','zebra'].forEach(k=>{Z[k]=ZOO4.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');});

  /* ---------- U1L1 hobbies ---------- */
  Object.assign(Z,{
    cycling:g(20,10,.85,PARK4.bike)+motion(40,120),
    camera:`<rect x="24" y="62" width="152" height="104" rx="16" fill="#3A3A4A" ${st}/><path d="M68 62l12-22h40l12 22z" fill="#3A3A4A" ${st}/><circle cx="100" cy="114" r="36" fill="#BFE2FF" ${st}/><circle cx="100" cy="114" r="18" fill="#2467C9" ${s3}/><circle cx="92" cy="106" r="6" fill="#fff"/><rect x="138" y="74" width="24" height="14" rx="4" fill="#FFC83D" ${s3}/><rect x="36" y="74" width="20" height="10" rx="3" fill="#E53935" ${s3}/>`,
    'taking photos':g(10,30,.8,`<rect x="24" y="62" width="152" height="104" rx="16" fill="#3A3A4A" ${st}/><path d="M68 62l12-22h40l12 22z" fill="#3A3A4A" ${st}/><circle cx="100" cy="114" r="36" fill="#BFE2FF" ${st}/><circle cx="100" cy="114" r="18" fill="#2467C9" ${s3}/><rect x="138" y="74" width="24" height="14" rx="4" fill="#FFC83D" ${s3}/>`)+`<g stroke="#FFC83D" stroke-width="7" stroke-linecap="round"><path d="M150 30l14-16M166 48l22-6M134 22l2-18"/></g>`+`<rect x="128" y="120" width="60" height="64" rx="4" fill="#fff" ${s3}/><rect x="136" y="128" width="44" height="36" fill="#8EC5F0"/><path d="M136 164l14-16 10 10 8-8 12 14z" fill="#2EA44F"/>`,
    chess:`<rect x="20" y="120" width="160" height="60" rx="6" fill="#F2D9A6" ${st}/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${20+i*20}" y="${120+(i%2)*30}" width="20" height="30" fill="#8B5A2B"/>`).join('')}<rect x="20" y="120" width="160" height="60" rx="6" fill="none" ${st}/>`+
      `<path d="M62 116h40v-10H62zM68 106q-8-36 10-56q10-12 26-6l-6 10q10 6 6 22l-14-4q-2 18 8 34z" fill="#3A3A4A" ${st}/><path d="M124 116h40v-10h-40zM132 106l6-40h12l6 40zM134 66h20M144 66V40M136 48h16" fill="#fff" ${st}/>`,
    basketball:`<path d="M140 20v170" stroke="#8C97A6" stroke-width="10"/><rect x="96" y="20" width="92" height="64" rx="6" fill="#fff" ${st}/><rect x="124" y="40" width="36" height="26" fill="none" ${s3}/><path d="M96 80h60" stroke="#E53935" stroke-width="8"/><path d="M100 84l8 30h36l8-30" fill="none" stroke="#fff" stroke-width="4"/><path d="M100 84l8 30h36l8-30M112 84l8 30M140 84l-8 30" fill="none" ${s3}/>`+
      `<circle cx="62" cy="134" r="44" fill="#FF8C1A" ${st}/><path d="M18 134h88M62 90v88M30 104q32 30 0 60M94 104q-32 30 0 60" fill="none" ${s3}/>`,
    baking:`<path d="M26 112h148q-6 66-74 66t-74-66z" fill="#BFE2FF" ${st}/><ellipse cx="100" cy="112" rx="74" ry="16" fill="#FFF4D6" ${st}/><path d="M118 112l40-84" stroke="#8C97A6" stroke-width="7" stroke-linecap="round"/><path d="M152 38q10-30 22-24t-8 34q-6 8-14-10z" fill="none" stroke="#8C97A6" stroke-width="5"/>`+
      g(-6,4,.45,`<path d="M50 120h100l-12 70H62z" fill="#FF8FB8" ${st}/><path d="M40 120q0-60 60-64q60 4 60 64z" fill="#8B5A2B" ${st}/><circle cx="100" cy="50" r="12" fill="#E53935" ${s3}/>`),
    fishing:`<path d="M24 186L130 30" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="150" r="10" fill="#3A3A4A" ${s3}/><path d="M130 30q30 10 30 90" fill="none" stroke="#3A3A4A" stroke-width="3"/>`+
      `<path d="M160 120q-4 14 6 16" fill="none" ${s3}/><path d="M110 150q34-26 70 0q-36 26-70 0z" fill="#5FA8E6" ${st}/><path d="M110 150l-20-16v32z" fill="#5FA8E6" ${st}/><circle cx="164" cy="146" r="5" fill="${O}"/><path d="M20 190q30-10 60 0t60 0t60 0" fill="none" stroke="#1E6FD9" stroke-width="6" stroke-linecap="round"/>`,
    camping:`<path d="M20 170L86 40l66 130z" fill="#2EA44F" ${st}/><path d="M86 40l24 130" stroke="${O}" stroke-width="4"/><path d="M86 108l-22 62h44z" fill="#1A5C34" ${st}/><path d="M76 40l10-20" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`+
      `<path d="M150 186l40-14M150 172l40 14" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/><path d="M170 176q-22-18-4-44q4 16 12 8q10 18-8 36z" fill="#FF8C1A" ${s3}/><path d="M170 172q-8-10 0-22q8 12 0 22z" fill="#FFC83D"/><path d="M10 186h180" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    gardening:`<path d="M54 120h92l-12 66H66z" fill="#C8623A" ${st}/><rect x="46" y="110" width="108" height="18" rx="4" fill="#E07B4F" ${st}/><path d="M100 110V60" stroke="#2EA44F" stroke-width="8" stroke-linecap="round"/><path d="M100 80q-36-4-40-34q34 0 40 34zM100 70q30-14 46-40q-34-4-46 40z" fill="#7CC35A" ${st}/>`+
      `<path d="M150 180l26-90" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/><path d="M168 96l-8-26q14-14 30 0l-8 30z" fill="#8C97A6" ${st}/>`,
  });
  Object.assign(Z,{'playing chess':Z.chess,'playing basketball':Z.basketball});
  /* ---------- U1L2 abilities ---------- */
  Object.assign(Z,{
    skate:`<path d="M50 40h56v70q34 0 46 20v20H44z" fill="#FF8FB8" ${st}/><path d="M50 60h56" stroke="#fff" stroke-width="8"/><path d="M60 80h18M60 96h18" ${s3}/><rect x="36" y="146" width="130" height="16" rx="6" fill="#8E44AD" ${st}/><circle cx="64" cy="176" r="14" fill="#FFC83D" ${st}/><circle cx="140" cy="176" r="14" fill="#FFC83D" ${st}/>`,
    piano:`<rect x="14" y="40" width="172" height="130" rx="10" fill="#3A3A4A" ${st}/><rect x="26" y="96" width="148" height="66" fill="#fff" ${s3}/>${[1,2,3,4,5,6].map(i=>`<path d="M${26+i*21.1} 96v66" ${s3}/>`).join('')}${[1,2,4,5,6].map(i=>`<rect x="${26+i*21.1-6}" y="96" width="12" height="38" fill="${O}"/>`).join('')}`+note(60,6,.6)+note(120,0,.6,'#E53935'),
    'speak English':`<path d="M20 40q0-20 20-20h120q20 0 20 20v74q0 20-20 20H86l-40 34 6-34H40q-20 0-20-20z" fill="#fff" ${st}/><text x="100" y="96" text-anchor="middle" ${F} font-size="46" fill="#1E6FD9">Hello!</text>`,
    juggle:`<path d="M40 150q60-150 120 0" fill="none" stroke="#8C97A6" stroke-width="5" stroke-dasharray="8 10"/>`+ball(60,80,20,'#E53935')+ball(100,40,20,'#FFC83D')+ball(140,80,20,'#1E6FD9')+
      `<path d="M30 190v-30q0-14 14-16h16q10 2 10 14" fill="#E8A86E" ${st}/><path d="M170 190v-30q0-14-14-16h-16q-10 2-10 14" fill="#E8A86E" ${st}/>`,
    drums:`<path d="M30 100v54q0 20 70 20t70-20v-54" fill="#E53935" ${st}/><ellipse cx="100" cy="100" rx="70" ry="22" fill="#F4F4F4" ${st}/><path d="M30 110l20 52M70 120l-10 52M110 122l10 50M150 116l-12 52" stroke="#FFC83D" stroke-width="5"/>`+
      `<path d="M60 20l40 70M150 24l-40 66" stroke="#C98B4E" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="90" r="8" fill="#C98B4E" ${s3}/>`,
    magic:`<ellipse cx="96" cy="160" rx="76" ry="16" fill="#3A3A4A" ${st}/><path d="M48 160V70h96v90" fill="#3A3A4A" ${st}/><rect x="48" y="128" width="96" height="16" fill="#E53935" ${s3}/><ellipse cx="96" cy="70" rx="48" ry="12" fill="#55556A" ${st}/>`+
      `<path d="M120 120L180 30" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M172 42L180 30" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`+spark(160,70,1)+spark(186,90,.7)+spark(30,40,1.1),
    guitar:g(100,100,1,`<path d="M-8 -10l58-74" stroke="#8B5A2B" stroke-width="14" stroke-linecap="round"/><rect x="42" y="-96" width="22" height="28" rx="4" fill="#5C3A1E" ${s3} transform="rotate(38 53 -82)"/>`+
      `<path d="M-30 -24q20-16 34 2q8 10 22 8q22 6 10 32q-6 12 2 26q6 30-30 40q-32 10-58-14q-22-22-6-50q10-12 4-24q2-16 22-20z" fill="#FF9F43" ${st}/><circle cx="-12" cy="22" r="14" fill="#5C3A1E" ${s3}/><path d="M-40 50l24-18" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M-20 30L44 -76M-10 30L52 -70" stroke="#fff" stroke-width="2"/>`),
  });
  Object.assign(Z,{'play the piano':Z.piano,'play the drums':Z.drums,'do magic tricks':Z.magic,'play the guitar':Z.guitar,juggling:Z.juggle});
  /* ---------- U1L3 how often ---------- */
  const tick=(x,y,on)=>on?`<circle cx="${x}" cy="${y}" r="11" fill="#2EA44F" ${s3}/><path d="M${x-5} ${y}l4 4 7-8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:`<circle cx="${x}" cy="${y}" r="11" fill="#fff" ${s3}/>`;
  // the 5-day school-week strip used in Book 3 (always / sometimes / never), so "usually" matches them
  const week5=(on)=>{const L='MTWTF';return `<rect x="10" y="64" width="180" height="76" rx="12" fill="#fff" ${st}/>`+on.map((v,i)=>`<text x="${40+i*30}" y="92" text-anchor="middle" ${F} font-size="18" fill="#16223F">${L[i]}</text>`+(v?`<circle cx="${40+i*30}" cy="116" r="13" fill="#7CC35A" ${s3}/><path d="M${33+i*30} 116l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:`<circle cx="${40+i*30}" cy="116" r="13" fill="#FF8C8C" ${s3}/><path d="M${35+i*30} 111l10 10M${45+i*30} 111l-10 10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`)).join('');};
  // a 7-day calendar card (M T W T F S S): the days that are on are filled in yellow
  const week7=(on)=>{const L='MTWTFSS';return `<rect x="6" y="40" width="188" height="124" rx="14" fill="#fff" ${st}/><path d="M6 54q0-14 14-14h160q14 0 14 14v26H6z" fill="#1E6FD9" ${st}/>`+
    on.map((v,i)=>`<text x="${23+i*25.7}" y="${69}" text-anchor="middle" ${F} font-size="19" fill="${i>4?'#FFE07A':'#fff'}">${L[i]}</text>`+(v?`<circle cx="${23+i*25.7}" cy="118" r="11.5" fill="#FFC83D" ${s3}/><path d="M${17.5+i*25.7} 118l4 4 7-8" fill="none" stroke="#16223F" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:`<circle cx="${23+i*25.7}" cy="118" r="11.5" fill="#EEF2F9" ${s3}/>`)).join('');};
  Object.assign(Z,{usually:week5([1,1,1,1,0]),'every day':week7([1,1,1,1,1,1,1]),'on weekends':week7([0,0,0,0,0,1,1]),'once a week':week7([0,0,1,0,0,0,0]),'twice a week':week7([0,1,0,0,1,0,0])});
  Z.tennis=`<g transform="rotate(-35 100 100)"><ellipse cx="100" cy="70" rx="44" ry="56" fill="#fff" stroke="#E53935" stroke-width="10"/>${[-30,-15,0,15,30].map(d=>`<path d="M${100+d} ${20+Math.abs(d)*.4}v${100-Math.abs(d)*.8}" stroke="#8C97A6" stroke-width="2"/><path d="M${60+Math.abs(d)*.4} ${70+d}h${80-Math.abs(d)*.8}" stroke="#8C97A6" stroke-width="2"/>`).join('')}<ellipse cx="100" cy="70" rx="44" ry="56" fill="none" stroke="${O}" stroke-width="4"/><rect x="92" y="126" width="16" height="64" rx="6" fill="#3A3A4A" ${s3}/></g>`+ball(160,156,22,'#D8F03C')+`<path d="M142 148q18 6 36 0" fill="none" stroke="#fff" stroke-width="4"/>`;
  Z['play tennis']=Z.tennis;
  Z.read=raw('a_reading');
  /* ---------- U1L4 talent show ---------- */
  const curtains=`<rect x="6" y="10" width="188" height="20" fill="#B3262B" ${st}/><path d="M10 30q30 40 10 150H6V30zM190 30q-30 40-10 150h14V30z" fill="#E53935" ${st}/>`;
  Object.assign(Z,{
    talent:`<path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" ${st}/><circle cx="80" cy="96" r="7" fill="${O}"/><circle cx="120" cy="96" r="7" fill="${O}"/><path d="M84 122q16 14 32 0" fill="none" ${s3} stroke-width="5"/>`+spark(30,30,1)+spark(176,150,.9),
    practice:g(-10,14,.82,raw('guitar'))+`<path d="M168 70a40 40 0 1 1-34-40" fill="none" stroke="#1E6FD9" stroke-width="10" stroke-linecap="round"/><path d="M124 14l20 16-20 16z" fill="#1E6FD9" ${s3}/>`,
    show:`<rect x="6" y="10" width="188" height="180" fill="#2C3E50" ${st}/>${curtains}<path d="M60 30L36 150h128L140 30z" fill="#FFF3B0" opacity=".55"/><rect x="20" y="150" width="160" height="20" fill="#C98B4E" ${st}/>`+
      `<circle cx="100" cy="104" r="16" fill="#E8A86E" ${s3}/><path d="M80 150q0-30 20-30t20 30z" fill="#8E44AD" ${s3}/>`+[30,60,90,120,150,175].map((x,i)=>`<circle cx="${x}" cy="${184+(i%2)*4}" r="14" fill="#3A3A4A" ${s3}/>`).join('')+spark(60,70,.8)+spark(150,60,.7),
    stage:`<rect x="10" y="110" width="180" height="60" fill="#C98B4E" ${st}/><path d="M10 110l20-22h140l20 22z" fill="#E0A76A" ${st}/><path d="M40 130h120" stroke="#8B5A2B" stroke-width="4"/>`+
      `<path d="M100 98V34" stroke="#3A3A4A" stroke-width="6"/><path d="M84 98h32" stroke="#3A3A4A" stroke-width="8" stroke-linecap="round"/><rect x="90" y="14" width="20" height="30" rx="10" fill="#8C97A6" ${s3}/>`+spark(36,40,1)+spark(164,46,1),
    costume:`<path d="M60 30q40 16 80 0l30 150q-70 20-140 0z" fill="#E53935" ${st}/><path d="M60 30q40 16 80 0" fill="none" stroke="#FFC83D" stroke-width="8"/>`+
      `<path d="M40 70q60-30 120 0q-6 34-34 28q-10-14-26-14t-26 14q-28 6-34-28z" fill="#3A3A4A" ${st}/><ellipse cx="76" cy="76" rx="12" ry="8" fill="#fff"/><ellipse cx="124" cy="76" rx="12" ry="8" fill="#fff"/>`+spark(100,140,1.3),
  });
  /* ---------- U2 past: a small "yesterday" calendar sits in the corner of a past-action picture ---------- */
  B4.past=k=>({comp:[[k,0,0,165],['yesterday',128,128,72]]});
  Object.assign(Z,{
    footprints:[[40,170,-10],[78,140,10],[70,100,-10],[108,72,10],[100,32,-10]].map(([x,y,r],i)=>g(x,y,1,`<ellipse cx="0" cy="0" rx="13" ry="20" fill="#8B5A2B" ${s3}/>${[-9,-3,3,9].map(d=>`<circle cx="${d}" cy="-26" r="4" fill="#8B5A2B"/>`).join('')}`,r+(i%2?0:0)))+`<path d="M150 40q-20 40 10 80" fill="none" stroke="#8C97A6" stroke-width="5" stroke-dasharray="6 10"/>`,
    headphones:`<path d="M40 120V96q0-62 60-62t60 62v24" fill="none" stroke="#3A3A4A" stroke-width="14" stroke-linecap="round"/><rect x="24" y="104" width="38" height="62" rx="14" fill="#1E6FD9" ${st}/><rect x="138" y="104" width="38" height="62" rx="14" fill="#1E6FD9" ${st}/>`+note(80,80,.8)+note(176,10,.5,'#E53935'),
    walk:'',
    visit:`<rect x="30" y="80" width="110" height="96" fill="#FFE0B8" ${st}/><path d="M20 84l65-56 65 56z" fill="#E53935" ${st}/><rect x="70" y="120" width="30" height="56" fill="#8B5A2B" ${st}/><rect x="40" y="100" width="22" height="22" fill="#BFE2FF" ${s3}/><rect x="110" y="100" width="22" height="22" fill="#BFE2FF" ${s3}/>`+
      `<path d="M162 70q-16-14-16 2q0 12 16 24q16-12 16-24q0-16-16-2z" fill="#FF6B9A" ${s3}/><path d="M146 150l40 0" stroke="${O}" stroke-width="5"/><path d="M168 132l18 18-18 18" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  delete Z.walk;
  /* sequence: five steps in a row, step n is big and lit */
  B4.seq=n=>{let s=`<circle cx="100" cy="82" r="62" fill="#EF8A68" ${st}/><text x="100" y="112" text-anchor="middle" ${F} font-size="86" fill="#fff">${n+1}</text>`;
    for(let i=0;i<5;i++){const x=36+i*32;s+=(i<4?`<path d="M${x+10} 170h12" stroke="#8C97A6" stroke-width="5"/>`:'')+`<circle cx="${x}" cy="170" r="${i===n?14:10}" fill="${i===n?'#EF8A68':i<n?'#C9D3E0':'#fff'}" ${s3}/>`;}
    return s;};
  Object.assign(Z,{first:B4.seq(0),next:B4.seq(1),then:B4.seq(2),'after that':B4.seq(3),finally:B4.seq(4)});
  const sky=(c1,c2,inner)=>`<defs><linearGradient id="sk${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="10" y="20" width="180" height="160" rx="14" fill="url(#sk${c1.slice(1)})" ${st}/>${inner}<path d="M12 140q50-20 90 0t86-4v30q0 12-14 12H26q-14 0-14-12z" fill="#7CC35A" ${st}/>`;
  const sunC=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#FFC83D'}" ${st}/>`;
  Object.assign(Z,{
    morning:sky('#BFE2FF','#FFE7B8',sunC(46,128,22)+`<g stroke="#FF8C1A" stroke-width="5" stroke-linecap="round"><path d="M46 92v-12M18 104l-8-6M74 104l8-6"/></g>`),
    afternoon:sky('#5FA8E6','#BFE2FF',sunC(100,58,26)+`<g stroke="#FF8C1A" stroke-width="5" stroke-linecap="round"><path d="M100 24v-6M64 58h-8M136 58h8M74 32l-6-6M126 32l6-6"/></g>`),
    evening:sky('#3B3F7A','#FF9F6B',sunC(150,134,22,'#FF8C1A')+`<path d="M60 40a20 20 0 1 0 18 28a16 16 0 1 1-18-28z" fill="#FFF3B0" ${s3}/>`+spark(110,44,.5)+spark(40,90,.4)),
  });
  /* irregular past (U2L3) */
  Object.assign(Z,{
    eye:`<path d="M14 100q86-90 172 0q-86 90-172 0z" fill="#fff" ${st}/><circle cx="100" cy="100" r="34" fill="#5FA8E6" ${st}/><circle cx="100" cy="100" r="15" fill="${O}"/><circle cx="110" cy="90" r="7" fill="#fff"/>`,
    key:`<circle cx="60" cy="70" r="36" fill="#FFC83D" ${st}/><circle cx="60" cy="70" r="14" fill="#fff" ${s3}/><path d="M86 96l70 70M128 138l18-18M146 156l16-16" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M86 96l70 70M128 138l18-18M146 156l16-16" stroke="#FFC83D" stroke-width="10" stroke-linecap="round"/>`,
    ear:`<path d="M70 40q60-30 80 30q10 40-20 60q-16 10-16 30q-4 26-34 20q-20-6-16-26" fill="#E8A86E" ${st}/><path d="M90 70q24-16 34 10q4 20-14 26" fill="none" ${s3} stroke-width="5"/>`,
    handshake:`<path d="M10 80h50l30 20h40l20-20h40v60h-34l-30 26q-10 8-20 0l-40-30H10z" fill="#E8A86E" ${st}/><path d="M60 80l30 20M90 120l16 14M104 110l18 16M118 102l18 14" fill="none" ${s3}/><rect x="0" y="70" width="22" height="80" fill="#1E6FD9" ${st}/><rect x="178" y="70" width="22" height="80" fill="#E53935" ${st}/>`,
    shopbag:`<path d="M70 70q0-44 30-44t30 44" fill="none" stroke="${O}" stroke-width="8"/><path d="M40 70h120l12 116H28z" fill="#EF8A68" ${st}/><circle cx="100" cy="122" r="22" fill="#fff" ${s3}/><text x="100" y="132" text-anchor="middle" ${F} font-size="28" fill="#2EA44F">$</text>`,
    apple:`<path d="M100 60q-40-24-64 10q-20 40 8 84q22 34 56 20q34 14 56-20q28-44 8-84q-24-34-64-10z" fill="#E53935" ${st}/><path d="M100 60q4-24 18-36" stroke="#8B5A2B" stroke-width="8" stroke-linecap="round"/><path d="M104 46q20-24 44-10q-20 22-44 10z" fill="#7CC35A" ${s3}/>`,
    sign:`<path d="M100 186V30" stroke="#8B5A2B" stroke-width="12"/><path d="M40 40h110l26 22-26 22H40z" fill="#2EA44F" ${st}/><path d="M160 98H50l-26 22 26 22h110z" fill="#1E6FD9" ${st}/><path d="M60 62h70M70 120h70" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    lunch:`<ellipse cx="100" cy="120" rx="86" ry="56" fill="#fff" ${st}/><ellipse cx="100" cy="120" rx="60" ry="36" fill="#F4F4F4" ${s3}/>`+at('sandwich',34,50,90)+at('apple',110,70,60),
  });
  Object.assign(Z,{
    saw:`<rect x="10" y="20" width="180" height="120" rx="10" fill="#2C3E50" ${st}/><path d="M40 140l-14 40M160 140l14 40" stroke="${O}" stroke-width="6"/>`+at('eye',50,40,100,80)+spark(30,40,.8),
    found:at('key',10,60,110)+at('magnifier',80,10,120),
    heard:at('ear',0,10,140)+note(130,40,.8)+note(160,100,.6,'#E53935'),
    met:at('handshake',0,0,200),
    bought:at('shopbag',10,10,180),
    ate:`<path d="M100 60q-40-24-64 10q-20 40 8 84q22 34 56 20q34 14 56-20q28-44 8-84q-24-34-64-10z" fill="#E53935" ${st}/><path d="M146 56q-20 16-6 32q-18 10-2 26q-14 12 4 26q8 4 22 0q20-40-18-84z" fill="#FFF4D6" ${s3}/><path d="M100 60q4-24 18-36" stroke="#8B5A2B" stroke-width="8" stroke-linecap="round"/>`,
    went:at('sign',20,10,170),
    had:at('lunch',0,10,200),
  });
  /* U2L4 story words */
  Object.assign(Z,{
    story:at('a_reading',10,40,180)+spark(40,30,1)+spark(160,24,1.2)+spark(100,14,.7),
    surprise:`<rect x="40" y="100" width="120" height="86" fill="#8E44AD" ${st}/><rect x="90" y="100" width="20" height="86" fill="#FFC83D" ${s3}/><path d="M30 92l66-26 8 22-66 26z" fill="#A55BC6" ${st}/>`+`<g stroke="#FF8C1A" stroke-width="7" stroke-linecap="round"><path d="M100 50V14M140 60l22-24M60 60L40 36"/></g>`+spark(170,90,1)+spark(26,140,.8),
    problem:`<path d="M100 20l86 150H14z" fill="#FFC83D" ${st}/><path d="M100 70v50" stroke="${O}" stroke-width="16" stroke-linecap="round"/><circle cx="100" cy="145" r="10" fill="${O}"/>`,
    suddenly:`<path d="M100 10L30 100h60l-36 90 110-110H96l40-70z" fill="#FFC83D" ${st}/>`+spark(36,30,1)+spark(170,150,1),
    because:at('rainy',0,30,90)+`<path d="M90 90h40" stroke="#EF8A68" stroke-width="10" stroke-linecap="round"/><path d="M120 74l18 16-18 16" fill="none" stroke="#EF8A68" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`+at('clock9',130,50,72)+`<text x="166" y="150" text-anchor="middle" ${F} font-size="26" fill="#E5533A">late!</text>`,
    'missed the bus':at('bus',50,20,150)+motion(60,70)+`<g transform="translate(20 120)"><circle cx="20" cy="0" r="14" fill="#E8A86E" ${s3}/><path d="M20 14l-6 30M14 44l-12 22M14 44l16 20M18 22l-20 10M18 22l20 4" stroke="${O}" stroke-width="7" stroke-linecap="round"/></g><text x="130" y="186" text-anchor="middle" ${F} font-size="30" fill="#E5533A">Wait!</text>`,
  });
  /* ---------- U3 plans ---------- */
  Object.assign(Z,{
    tomorrow:`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="44" rx="14" fill="#2EA44F" ${st}/><path d="M60 18v24M140 18v24" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M60 126h78M112 98l28 28-28 28" fill="none" stroke="#2EA44F" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
    museum:`<path d="M14 66L100 18l86 48z" fill="#E9E2D0" ${st}/><rect x="20" y="66" width="160" height="14" fill="#E9E2D0" ${st}/>${[34,70,106,142].map(x=>`<rect x="${x}" y="80" width="22" height="80" fill="#F7F3E8" ${s3}/>`).join('')}<rect x="12" y="160" width="176" height="24" fill="#E9E2D0" ${st}/><circle cx="100" cy="46" r="10" fill="#FFC83D" ${s3}/>`,
    cake:`<rect x="34" y="104" width="132" height="72" rx="8" fill="#FF8FB8" ${st}/><path d="M34 120q16 14 33 0t33 0t33 0t33 0" fill="none" stroke="#fff" stroke-width="8"/><rect x="50" y="64" width="100" height="44" rx="6" fill="#FFF4D6" ${st}/>${[70,100,130].map(x=>`<rect x="${x-4}" y="36" width="8" height="28" fill="#5FA8E6" ${s3}/><path d="M${x} 20q8 10 0 16q-8-6 0-16z" fill="#FF8C1A" ${s3}/>`).join('')}<path d="M20 180h160" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    'make a cake':'',
    'watch a game':`<rect x="10" y="30" width="180" height="120" rx="12" fill="#2C3E50" ${st}/><rect x="24" y="44" width="152" height="92" fill="#7CC35A"/><path d="M100 44v92" stroke="#fff" stroke-width="4"/><circle cx="100" cy="90" r="20" fill="none" stroke="#fff" stroke-width="4"/>`+g(118,70,.22,PARK4.ball)+`<path d="M70 150l-16 34M130 150l16 34" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`,
    test:`<rect x="40" y="16" width="120" height="164" rx="8" fill="#fff" ${st}/><path d="M60 60h50M60 90h70M60 120h56" stroke="#8C97A6" stroke-width="7" stroke-linecap="round"/><path d="M134 54l6 6 12-14M140 84l6 6 12-14" fill="none" stroke="#2EA44F" stroke-width="5" stroke-linecap="round"/><text x="130" y="168" text-anchor="middle" ${F} font-size="40" fill="#E5533A">A+</text>`,
    'stay home':'',
  });
  Z['make a cake']=Z.cake;Z['stay home']=raw('house');Z['study for a test']=Z.test;Z['visit a museum']=Z.museum;Z['practice the piano']=Z.piano;Z['help my dad']=raw('a_carry');Z['play basketball']=Z.basketball;
  Object.assign(Z,{
    invitation:`<rect x="20" y="60" width="160" height="110" rx="8" fill="#FFF4D6" ${st}/><path d="M20 60l80 60 80-60" fill="none" ${st}/><rect x="56" y="18" width="88" height="80" rx="6" fill="#fff" ${st}/>`+g(100,52,.5,`<path d="M0 -36l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z" fill="#FF6B9A" ${s3}/>`)+`<path d="M20 60l80 60 80-60v110H20z" fill="#FFE7B8" ${st}/>`,
    picnic:`<path d="M10 150l40-50h140l-30 50z" fill="#fff" ${st}/>${[0,1,2,3].map(i=>`<path d="M${30+i*36} 150l${30} -50" stroke="#E53935" stroke-width="10"/>`).join('')}<path d="M10 150l40-50h140l-30 50z" fill="none" ${st}/>`+
      `<path d="M60 80h80l-8 50H68z" fill="#C98B4E" ${st}/><path d="M72 80q28-50 56 0" fill="none" stroke="${O}" stroke-width="7"/><path d="M68 96h64M70 112h60" stroke="#8B5A2B" stroke-width="4"/>`+at('apple',130,40,50),
    concert:`<rect x="6" y="110" width="188" height="30" fill="#8E44AD" ${st}/><path d="M60 110L40 14M140 110l20-96" stroke="#FFF3B0" stroke-width="16" opacity=".8"/>`+at('guitar',30,30,90)+at('drums',100,40,80)+note(150,4,.6)+note(20,10,.55,'#E53935')+[24,56,88,120,152,180].map((x,i)=>`<circle cx="${x}" cy="${170+(i%2)*6}" r="16" fill="#3A3A4A" ${s3}/><path d="M${x-6} ${150}l-6-24" stroke="#3A3A4A" stroke-width="7" stroke-linecap="round"/>`).join(''),
    'movie night':`<rect x="20" y="20" width="160" height="96" rx="8" fill="#2C3E50" ${st}/><path d="M86 48l34 20-34 20z" fill="#FFC83D" ${s3}/><path d="M150 36a12 12 0 1 0 10 18a9 9 0 1 1-10-18z" fill="#FFF3B0"/>`+at('popcorn',60,110,84),
    free:`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="40" rx="14" fill="#2EA44F" ${st}/><circle cx="100" cy="124" r="36" fill="#FFE07A" ${s3}/><circle cx="88" cy="116" r="5" fill="${O}"/><circle cx="112" cy="116" r="5" fill="${O}"/><path d="M84 134q16 14 32 0" fill="none" ${s3} stroke-width="5"/>`,
    busy:`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="40" rx="14" fill="#E5533A" ${st}/>`+[0,1,2,3].map(i=>`<rect x="36" y="${80+i*24}" width="128" height="16" rx="5" fill="${['#FFC83D','#5FA8E6','#FF8FB8','#7CC35A'][i]}" ${s3}/>`).join(''),
  });
  /* U3L3 places + where */
  const busstop=`<path d="M50 186V30" stroke="#8C97A6" stroke-width="10"/><circle cx="50" cy="40" r="26" fill="#1E6FD9" ${st}/>`+g(50,40,.18,`<rect x="-50" y="-32" width="100" height="58" rx="10" fill="#fff"/><circle cx="-28" cy="28" r="10" fill="#fff"/><circle cx="28" cy="28" r="10" fill="#fff"/>`)+`<path d="M90 186V90h100v96" fill="none" ${st}/><path d="M84 90h112" stroke="${O}" stroke-width="10" stroke-linecap="round"/><rect x="96" y="140" width="88" height="12" rx="4" fill="#C98B4E" ${s3}/>`;
  Object.assign(Z,{
    'bus stop':busstop,
    'train station':`<rect x="16" y="60" width="168" height="120" fill="#FFE0B8" ${st}/><path d="M6 64l94-44 94 44z" fill="#2467C9" ${st}/><circle cx="100" cy="52" r="12" fill="#fff" ${s3}/><path d="M100 44v8h6" ${s3}/><rect x="78" y="116" width="44" height="64" fill="#8B5A2B" ${st}/>`+g(14,124,.42,`<rect x="10" y="20" width="100" height="70" rx="14" fill="#E53935" ${st}/><rect x="24" y="32" width="32" height="24" fill="#BFE2FF" ${s3}/><circle cx="34" cy="96" r="12" fill="#3A3A4A" ${s3}/><circle cx="86" cy="96" r="12" fill="#3A3A4A" ${s3}/>`)+g(128,124,.42,`<rect x="10" y="20" width="100" height="70" rx="14" fill="#E53935" ${st}/><rect x="64" y="32" width="32" height="24" fill="#BFE2FF" ${s3}/><circle cx="34" cy="96" r="12" fill="#3A3A4A" ${s3}/><circle cx="86" cy="96" r="12" fill="#3A3A4A" ${s3}/>`),
    pin:`<path d="M100 186q-60-70-60-110a60 60 0 0 1 120 0q0 40-60 110z" fill="#E5533A" ${st}/><circle cx="100" cy="76" r="22" fill="#fff" ${s3}/>`,
  });
  const map=`<rect x="10" y="20" width="180" height="160" rx="10" fill="#E7F5D9" ${st}/><path d="M10 110h180M110 20v160" stroke="#fff" stroke-width="16"/><path d="M10 110h180M110 20v160" stroke="#C9D3E0" stroke-width="2" stroke-dasharray="8 8"/>`;
  const kid=(x,y,s,c)=>g(x,y,s||1,`<circle cx="0" cy="-30" r="12" fill="#E8A86E" ${s3}/><path d="M-12 0q0-18 12-18t12 18z" fill="${c||'#EF8A68'}" ${s3}/><path d="M-6 0v14M6 0v14" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`);
  Object.assign(Z,{
    'meeting place':map+at('museum',22,30,70)+at('pin',118,36,64)+kid(140,170,.9,'#1E6FD9')+kid(170,170,.9),
    near:at('museum',20,40,110)+at('tree',134,70,64)+`<path d="M130 120h14" stroke="#2EA44F" stroke-width="6"/>`+kid(150,180,1.1,'#2EA44F'),
    'in front of':at('museum',30,10,140)+kid(100,190,1.6,'#EF8A68')+`<path d="M140 176h46M172 162l14 14-14 14" fill="none" stroke="#2EA44F" stroke-width="0"/>`,
    early:at('clock9',10,20,120)+`<circle cx="150" cy="140" r="36" fill="#2EA44F" ${st}/><path d="M132 140l12 12 22-24" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
    late:at('clock11',10,20,120)+`<circle cx="150" cy="140" r="36" fill="#E5533A" ${st}/><path d="M150 118v26" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="150" cy="160" r="6" fill="#fff"/>`,
  });
  /* U3L4 weekend plan */
  Object.assign(Z,{
    weekend:`<rect x="14" y="40" width="172" height="130" rx="14" fill="#fff" ${st}/><rect x="14" y="40" width="172" height="36" rx="14" fill="#E5533A" ${st}/><rect x="28" y="88" width="66" height="70" rx="8" fill="#FFC83D" ${s3}/><rect x="106" y="88" width="66" height="70" rx="8" fill="#FFC83D" ${s3}/><text x="61" y="134" text-anchor="middle" ${F} font-size="30" fill="#16223F">SAT</text><text x="139" y="134" text-anchor="middle" ${F} font-size="30" fill="#16223F">SUN</text>`,
    plan:`<rect x="34" y="24" width="132" height="164" rx="10" fill="#C98B4E" ${st}/><rect x="48" y="40" width="104" height="136" fill="#fff" ${s3}/><rect x="76" y="14" width="48" height="22" rx="6" fill="#8C97A6" ${s3}/>${[0,1,2].map(i=>`<rect x="58" y="${60+i*38}" width="20" height="20" rx="4" fill="#fff" ${s3}/><path d="M86 ${70+i*38}h52" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"/>`+(i<2?`<path d="M60 ${70+i*38}l6 6 12-14" fill="none" stroke="#2EA44F" stroke-width="5" stroke-linecap="round"/>`:'')).join('')}`,
    schedule:`<rect x="16" y="20" width="168" height="164" rx="10" fill="#fff" ${st}/>`+[["10:00",'#FFC83D'],["12:00",'#7CC35A'],["2:00",'#5FA8E6'],["4:00",'#FF8FB8']].map(([t,c],i)=>`<text x="30" y="${58+i*38}" ${F} font-size="22" fill="#16223F">${t}</text><rect x="100" y="${38+i*38}" width="72" height="26" rx="6" fill="${c}" ${s3}/>`).join(''),
    snacks:`<path d="M30 60h60l-6 120H36z" fill="#E53935" ${st}/><path d="M30 60l6-20h48l6 20" fill="#FFC83D" ${st}/><circle cx="60" cy="110" r="16" fill="#FFC83D" ${s3}/>`+at('apple',100,90,90)+at('muffin',110,10,80),
    bring:at('backpack',0,20,140)+`<path d="M130 110h44M158 94l18 16-18 16" fill="none" stroke="#2EA44F" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
    prepare:`<rect x="20" y="130" width="160" height="40" rx="8" fill="#C98B4E" ${st}/>`+at('sandwich',30,40,110)+`<path d="M150 30l-14 100" stroke="#8C97A6" stroke-width="10" stroke-linecap="round"/><path d="M136 130l-4 30" stroke="#3A3A4A" stroke-width="14" stroke-linecap="round"/>`,
    decide:`<circle cx="100" cy="110" r="40" fill="#FFE07A" ${st}/><circle cx="88" cy="104" r="5" fill="${O}"/><circle cx="112" cy="104" r="5" fill="${O}"/><path d="M90 126h20" ${s3} stroke-width="5"/>`+
      `<rect x="10" y="14" width="70" height="56" rx="12" fill="#fff" ${st}/><rect x="120" y="14" width="70" height="56" rx="12" fill="#fff" ${st}/>`+at('picnic',16,16,58,52)+at('movie night',126,16,58,52)+`<circle cx="170" cy="70" r="16" fill="#2EA44F" ${s3}/><path d="M162 70l6 6 10-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M80 160q20 20 40 0" fill="none"/>`,
  });
  /* ---------- U4 animals ---------- */
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||6}" fill="${O}"/><circle cx="${x+2}" cy="${y-2}" r="${(r||6)/3}" fill="#fff"/>`;
  Object.assign(Z,{
    parrot:`<path d="M96 120q-10 50 10 70h20q-6-30 4-60z" fill="#1E6FD9" ${st}/><ellipse cx="110" cy="110" rx="40" ry="54" fill="#2EA44F" ${st}/><path d="M84 96q-30 30-10 70q24-10 32-50z" fill="#FFC83D" ${st}/><circle cx="114" cy="56" r="36" fill="#E53935" ${st}/><path d="M140 50q30 6 22 34q-10-12-26-10z" fill="#FFC83D" ${st}/>`+eye(124,48,7)+`<path d="M88 170l-6 16M110 170l0 16" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M30 186h140" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/>`,
    owl:`<ellipse cx="100" cy="114" rx="62" ry="72" fill="#A86B34" ${st}/><ellipse cx="100" cy="136" rx="38" ry="44" fill="#F2D9A6" ${s3}/>${[0,1,2].map(i=>`<path d="M${80+i*20} ${120+(i%2)*12}q6 8 12 0" fill="none" ${s3}/>`).join('')}<path d="M48 60l8-40 24 26M152 60l-8-40-24 26" fill="#A86B34" ${st}/><circle cx="76" cy="80" r="24" fill="#fff" ${st}/><circle cx="124" cy="80" r="24" fill="#fff" ${st}/>`+eye(76,80,10)+eye(124,80,10)+`<path d="M92 98l8 16 8-16z" fill="#FFC83D" ${s3}/>`,
    fish:`<path d="M150 100l40-36v72z" fill="#FF8C1A" ${st}/><path d="M20 100q60-70 140 0q-80 70-140 0z" fill="#FF9F43" ${st}/>${[60,84,108,132].map(x=>`<path d="M${x} 80q10 20 0 40" fill="none" stroke="#C8621A" stroke-width="4"/>`).join('')}`+eye(46,94,7)+`<path d="M90 60q10-20 30-8" fill="#FF8C1A" ${s3}/>`,
    rabbit:`<ellipse cx="100" cy="150" rx="56" ry="40" fill="#EDEDED" ${st}/><circle cx="100" cy="96" r="38" fill="#EDEDED" ${st}/><path d="M78 66q-16-56 4-60q16 4 10 58M122 66q16-56-4-60q-16 4-10 58" fill="#EDEDED" ${st}/><path d="M82 50q-4-30 2-36M118 50q4-30-2-36" stroke="#FFB3CB" stroke-width="7" stroke-linecap="round"/>`+eye(86,92)+eye(114,92)+`<path d="M96 106h8l-4 6z" fill="#E06A98" ${s3}/><circle cx="154" cy="150" r="14" fill="#fff" ${s3}/>${[0,1,2,3].map(i=>`<path d="M${60+i*22} 132q4-8 8 0" fill="none" stroke="#B9B9B9" stroke-width="4"/>`).join('')}`,
    eagle:`<path d="M100 110Q50 40 4 60q30 20 40 44q30 0 56 6zM100 110Q150 40 196 60q-30 20-40 44q-30 0-56 6z" fill="#6B4423" ${st}/><ellipse cx="100" cy="120" rx="24" ry="40" fill="#6B4423" ${st}/><circle cx="100" cy="76" r="22" fill="#fff" ${st}/><path d="M104 80l20 6-14 12z" fill="#FFC83D" ${st}/>`+eye(106,72,5)+`<path d="M88 158l-10 20h44l-10-20z" fill="#fff" ${st}/>`,
    butterfly:`<path d="M100 100Q40 10 20 50q-10 40 80 50zM100 100Q160 10 180 50q10 40-80 50zM100 104q-70 10-60 50q20 20 60-50zM100 104q70 10 60 50q-20 20-60-50z" fill="#FF8FB8" ${st}/><circle cx="56" cy="62" r="12" fill="#FFC83D" ${s3}/><circle cx="144" cy="62" r="12" fill="#FFC83D" ${s3}/><ellipse cx="100" cy="104" rx="8" ry="40" fill="#3A3A4A" ${st}/><path d="M96 66q-10-20-20-26M104 66q10-20 20-26" fill="none" ${s3}/>`,
    feather:`<path d="M40 180L150 30" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M150 26q40 20-10 90q-30 40-80 40q0-50 30-90q30-40 60-40z" fill="#5FA8E6" ${st}/>${[0,1,2,3].map(i=>`<path d="M${130-i*20} ${56+i*24}l${30} 6M${120-i*20} ${56+i*24}l-${20} -16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M44 176L150 30" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    scales:`<path d="M150 100l40-36v72z" fill="#2EA44F" ${st}/><path d="M20 100q60-70 140 0q-80 70-140 0z" fill="#7CC35A" ${st}/>`+[0,1,2,3].map(r=>[0,1,2,3].map(c=>{const x=62+c*22+(r%2)*11,y=78+r*14;return x<150?`<path d="M${x-10} ${y}q10 14 20 0" fill="none" stroke="#1A5C34" stroke-width="4"/>`:'';}).join('')).join('')+eye(44,94,7)+`<circle cx="104" cy="100" r="62" fill="none" stroke="#FFC83D" stroke-width="6" stroke-dasharray="10 8"/>`,
  });
  Object.assign(Z,{
    wings:Z.butterfly+`<path d="M18 100h-8M190 100h-8" stroke="#FFC83D" stroke-width="0"/>`,
    fur:Z.rabbit+`<circle cx="100" cy="150" r="64" fill="none" stroke="#FFC83D" stroke-width="6" stroke-dasharray="10 8"/>`,
    feathers:at('feather',0,0,130)+at('feather',60,50,140),
    beak:at('parrot',0,0,200)+`<circle cx="148" cy="66" r="30" fill="none" stroke="#FFC83D" stroke-width="7" stroke-dasharray="10 8"/>`,
    tail:at('monkey',0,0,200)+`<circle cx="152" cy="126" r="36" fill="none" stroke="#FFC83D" stroke-width="7" stroke-dasharray="10 8"/>`,
    climb:at('tree',40,0,160,200)+at('monkey',70,40,90)+`<path d="M170 150V60M156 76l14-16 14 16" fill="none" stroke="#2EA44F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    fly:at('eagle',30,30,150)+`<path d="M24 160q40-10 60 10M120 170q30-20 60-10" fill="none" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"/>`+`<path d="M20 60q-14 0-12-14q2-12 16-10q6-18 24-16q16 2 20 16q16-2 18 12q2 12-12 12z" fill="#fff" ${s3}/>`,
  });
  /* habitats: a framed scene */
  const frame=(bg,inner)=>`<rect x="6" y="14" width="188" height="172" rx="16" fill="${bg}" ${st}/><clipPath id="hc"><rect x="8" y="16" width="184" height="168" rx="14"/></clipPath><g clip-path="url(#hc)">${inner}</g><rect x="6" y="14" width="188" height="172" rx="16" fill="none" ${st}/>`;
  const pine=(x,y,s,c)=>g(x,y,s,`<rect x="-6" y="40" width="12" height="24" fill="#8B5A2B" ${s3}/><path d="M0 -40l30 50H-30zM0 -14l36 58H-36z" fill="${c||'#2EA44F'}" ${s3}/>`);
  const wave=(y,c)=>`<path d="M0 ${y}q25-14 50 0t50 0t50 0t50 0V200H0z" fill="${c}" ${s3}/>`;
  Object.assign(Z,{
    forest:frame('#D6F0FF',`<rect x="0" y="150" width="200" height="50" fill="#7CC35A"/>`+pine(40,96,1.1)+pine(100,80,1.3,'#1F8A47')+pine(160,100,1)+pine(70,130,.7,'#1A5C34')+pine(140,140,.6,'#1A5C34')),
    ocean:frame('#D6F0FF',wave(70,'#5FA8E6')+wave(110,'#1E6FD9')+wave(150,'#1452A8')+`<circle cx="160" cy="40" r="16" fill="#FFC83D" ${s3}/>`),
    desert:frame('#FFE7B8',`<circle cx="150" cy="50" r="22" fill="#FFC83D" ${s3}/><path d="M0 130q60-40 120 0t80 0V200H0z" fill="#F2C46D" ${s3}/><path d="M0 160q60-20 110 0t90-10V200H0z" fill="#E8A84A" ${s3}/>`+`<path d="M60 150V80q0-12 10-12t10 12v70" fill="#2EA44F" ${s3}/><path d="M60 110H44V90M80 104h14V86" fill="none" stroke="#2EA44F" stroke-width="10" stroke-linecap="round"/><path d="M60 110H44V90M80 104h14V86" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" opacity=".4"/>`),
    grassland:frame('#D6F0FF',`<rect x="0" y="120" width="200" height="80" fill="#C9D86A"/><path d="M0 120h200" ${s3}/>`+[20,50,90,130,170].map(x=>`<path d="M${x} 190l-6-26M${x} 190l0-30M${x} 190l6-26" stroke="#7A8F2B" stroke-width="4" stroke-linecap="round"/>`).join('')+`<rect x="136" y="78" width="10" height="46" fill="#8B5A2B" ${s3}/><path d="M100 80q40-30 84 0q-40 10-84 0z" fill="#5E9C32" ${s3}/><circle cx="40" cy="44" r="16" fill="#FFC83D" ${s3}/>`),
    rainforest:frame('#1F8A47',`<rect x="0" y="0" width="200" height="200" fill="#2EA44F"/>`+[[30,40],[90,20],[150,50],[60,110],[130,120],[180,150],[20,160]].map(([x,y])=>`<path d="M${x} ${y}q30-30 50 0q-25 20-50 0zM${x} ${y}q-30-30-50 0q25 20 50 0z" fill="#7CC35A" ${s3}/>`).join('')+`<path d="M70 0v90q0 10 8 10M140 0v70" fill="none" stroke="#8B5A2B" stroke-width="5"/>`+at('parrot',120,90,80)),
    arctic:frame('#BFE2FF',`<path d="M0 130l40-40 30 24 40-50 50 60 40-20V200H0z" fill="#fff" ${s3}/><path d="M0 160h200V200H0z" fill="#8EC5F0" ${s3}/><path d="M30 160l20-12h50l10 12z" fill="#fff" ${s3}/>`+[[30,30],[100,20],[170,40],[140,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')),
    habitat:frame('#D6F0FF',`<rect x="0" y="130" width="200" height="70" fill="#7CC35A"/><ellipse cx="110" cy="160" rx="70" ry="22" fill="#5FA8E6" ${s3}/>`+at('frog',70,100,70)+pine(40,80,.8)+`<circle cx="160" cy="46" r="16" fill="#FFC83D" ${s3}/>`),
  });
  Z['the Arctic']=Z.arctic;
  Object.assign(Z,{
    dolphin:`<path d="M20 120q40-70 120-60q30 4 44 20q-10 4-22 2q-10 40-60 50l10 24-30-20q-40 4-62-16z" fill="#7FA7C9" ${st}/><path d="M86 66q10-30 30-36q-4 20 0 30" fill="#7FA7C9" ${st}/><path d="M40 128q40 16 90-6" fill="none" stroke="#D6E6F3" stroke-width="10" stroke-linecap="round"/>`+eye(148,78,6)+`<path d="M10 120l-6-20 26 12M10 124l-4 22 24-16" fill="#7FA7C9" ${s3}/>`,
    camel:`<path d="M40 110q10-60 50-40q14-30 40 0q20-20 30 30v20H40z" fill="#D9A55B" ${st}/><path d="M50 128v56M74 128v56M134 128v56M156 128v56" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M50 128v56M74 128v56M134 128v56M156 128v56" stroke="#D9A55B" stroke-width="9" stroke-linecap="round"/><path d="M160 120q16-40 8-80q10-14 26-4v14h-10q4 40-12 70z" fill="#D9A55B" ${st}/>`+eye(182,40,5)+`<path d="M40 120q-14 10-14 30" fill="none" ${s3}/>`,
    'polar bear':`<ellipse cx="96" cy="120" rx="76" ry="48" fill="#fff" ${st}/><path d="M40 150v34h24v-26M124 150v34h24v-26" fill="#fff" ${st}/><circle cx="160" cy="92" r="30" fill="#fff" ${st}/><circle cx="148" cy="64" r="10" fill="#fff" ${st}/><ellipse cx="184" cy="100" rx="10" ry="8" fill="#fff" ${st}/><circle cx="190" cy="98" r="5" fill="${O}"/>`+eye(166,86,5),
    deer:`<ellipse cx="90" cy="120" rx="60" ry="32" fill="#B5763A" ${st}/><path d="M50 140v44M70 144v40M114 144v40M134 140v44" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M50 140v44M70 144v40M114 144v40M134 140v44" stroke="#B5763A" stroke-width="6" stroke-linecap="round"/><path d="M130 110q10-40 20-56l22 8q-10 20-26 56z" fill="#B5763A" ${st}/><ellipse cx="164" cy="58" rx="22" ry="16" fill="#B5763A" ${st}/>`+eye(168,54,5)+`<path d="M150 44q-10-20-4-36M146 30l-12-10M160 44q6-20 20-30M172 22l10 0" fill="none" stroke="#6B4423" stroke-width="6" stroke-linecap="round"/>${[70,90,110].map(x=>`<circle cx="${x}" cy="106" r="5" fill="#fff"/>`).join('')}`,
  });
  /* U4L3 natural places */
  const mtn=(x,b,w,h,c)=>`<path d="M${x-w/2} ${b}L${x} ${b-h}L${x+w/2} ${b}z" fill="${c||'#8C97A6'}" ${st}/><path d="M${x-w*.12} ${b-h*.76}L${x} ${b-h}L${x+w*.12} ${b-h*.76}l-${w*.06} 8-${w*.06}-8-${w*.06} 8z" fill="#fff" ${s3}/>`;
  Object.assign(Z,{
    mountain:frame('#D6F0FF',mtn(70,190,150,110,'#9AA6B8')+mtn(130,190,170,160)),
    waterfall:frame('#D6F0FF',`<path d="M0 60h70v140H0zM130 60h70v140h-70z" fill="#8C97A6" ${s3}/><rect x="70" y="60" width="60" height="110" fill="#5FA8E6"/><path d="M80 60v100M100 60v110M120 60v100" stroke="#fff" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="176" rx="90" ry="20" fill="#1E6FD9" ${s3}/><path d="M60 170q10-10 20 0M120 170q10-10 20 0" fill="none" stroke="#fff" stroke-width="4"/>`+pine(20,40,.6)+pine(180,40,.6)),
    island:frame('#D6F0FF',wave(130,'#5FA8E6')+`<ellipse cx="100" cy="140" rx="60" ry="22" fill="#F2C46D" ${s3}/><path d="M100 136q-6-50 10-80" fill="none" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/><path d="M110 56q-30-20-50 0q30 0 50 0zM110 56q30-24 50 4q-30-6-50-4zM110 56q-6-30 20-40q-6 20-20 40z" fill="#2EA44F" ${s3}/>`),
    cave:frame('#D6F0FF',`<path d="M0 200V100q30-80 100-80t100 80v100z" fill="#8C97A6" ${s3}/><path d="M50 200v-60q0-50 50-50t50 50v60z" fill="#2C2C3A" ${s3}/><rect x="0" y="180" width="200" height="20" fill="#7CC35A"/>`+eye(86,150,5)+eye(110,150,5)),
    volcano:frame('#FFE7B8',`<path d="M10 200L80 70h40l70 130z" fill="#8B5A2B" ${st}/><path d="M80 70h40l-10 30-10-14-10 18z" fill="#FF6A1A" ${s3}/><path d="M80 66q-20-30 10-40q10-20 30-4q30 0 20 30" fill="#B9B9B9" ${s3}/>`),
    beautiful:frame('#D6F0FF',`<path d="M0 200V120q100-40 200 0v80z" fill="#7CC35A" ${s3}/>`+[[30,150],[70,170],[150,160],[180,180]].map(([x,y])=>g(x-20,y-40,.25,PARK4.flower)).join('')+`<path d="M20 110q80-120 160 0" fill="none" stroke="#FF6B6B" stroke-width="8"/><path d="M30 112q70-104 140 0" fill="none" stroke="#FFC83D" stroke-width="8"/><path d="M40 114q60-88 120 0" fill="none" stroke="#5FA8E6" stroke-width="8"/>`+spark(40,40,1)+spark(170,60,1)),
    higher:`<path d="M10 186h180" stroke="${O}" stroke-width="5"/>`+mtn(60,186,90,70,'#9AA6B8')+mtn(140,186,110,160)+`<path d="M190 30v40M180 40l10-12 10 12" fill="none" stroke="#2EA44F" stroke-width="6" stroke-linecap="round"/>`,
    deeper:`<path d="M14 60v60h70V60M116 60v120h70V60" fill="#5FA8E6" ${st}/><path d="M14 60h70M116 60h70" stroke="#fff" stroke-width="4"/><path d="M151 76v86M141 150l10 14 10-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    wider:`<rect x="0" y="0" width="200" height="200" fill="#7CC35A" rx="14"/><path d="M0 30h200v30H0zM0 100h200v80H0z" fill="#5FA8E6" ${s3}/><path d="M30 140h140M44 128l-14 12 14 12M156 128l14 12-14 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  });
  /* U4L4 helping nature */
  const bin=(c)=>`<path d="M44 64h112l-12 120H56z" fill="${c}" ${st}/><rect x="34" y="50" width="132" height="20" rx="6" fill="${c}" ${st}/>`;
  const rec=(x,y,s)=>g(x,y,s,[0,120,240].map(a=>`<g transform="rotate(${a})"><path d="M-14 -24h28l-8 -10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(''));
  Object.assign(Z,{
    recycle:bin('#1E6FD9')+rec(100,124,1.2)+at('bottle',140,0,60),
    reuse:at('bottle',0,30,110)+`<path d="M90 100h30M108 86l14 14-14 14" fill="none" stroke="#2EA44F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 110h56l-6 76h-44z" fill="#8EC5F0" ${st}/><path d="M158 110V70" stroke="#2EA44F" stroke-width="6"/><path d="M158 84q-24-4-26-24q22 0 26 24zM158 78q20-10 26-28q-22 0-26 28z" fill="#7CC35A" ${s3}/>`,
    'save water':`<path d="M30 40h80v26H30zM90 66v30h40V66" fill="#8C97A6" ${st}/><rect x="56" y="24" width="28" height="16" rx="4" fill="#E53935" ${s3}/><path d="M110 110q-20 30 0 44q20-14 0-44z" fill="#5FA8E6" ${st}/><circle cx="150" cy="150" r="32" fill="#2EA44F" ${st}/><path d="M134 150l11 11 20-22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    'plant trees':`<path d="M10 170q90-30 180 0v24H10z" fill="#8B5A2B" ${st}/><path d="M80 164V100" stroke="#8B5A2B" stroke-width="8"/><circle cx="80" cy="90" r="30" fill="#7CC35A" ${st}/><path d="M140 170l20-110" stroke="#C98B4E" stroke-width="9" stroke-linecap="round"/><path d="M136 172l-8 20q16 8 26-2l2-22z" fill="#8C97A6" ${st}/>`,
    'pick up litter':`<path d="M90 80q-34-6-42 30l-8 76h104l-8-76q-8-34-46-30z" fill="#3A3A4A" ${st}/><path d="M80 80l14-22 14 22" fill="none" stroke="${O}" stroke-width="5"/>`+g(118,8,.7,`<g transform="rotate(30 50 60)"><rect x="20" y="20" width="60" height="90" rx="10" fill="#E53935" ${st}/><rect x="20" y="44" width="60" height="30" fill="#fff" ${s3}/></g>`)+`<path d="M140 104q-10 14-30 10M118 106l-8 8 12 2" fill="none" stroke="#2EA44F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    protect:`<circle cx="100" cy="100" r="50" fill="#5FA8E6" ${st}/><path d="M70 70q20-10 30 10t30 0M66 116q20 10 30-6t30 14" fill="none" stroke="#7CC35A" stroke-width="16" stroke-linecap="round"/><circle cx="100" cy="100" r="50" fill="none" ${st}/><path d="M30 190q-30-60 10-110q10-10 20 0l10 40q-30 30 0 70zM170 190q30-60-10-110q-10-10-20 0l-10 40q30 30 0 70z" fill="#E8A86E" ${st}/>`,
    'turn off the lights':`<path d="M70 120q-34-30-20-70q16-36 50-36t50 36q14 40-20 70v20H70z" fill="#EEF2F9" ${st}/><rect x="70" y="140" width="60" height="30" rx="6" fill="#8C97A6" ${st}/><path d="M80 186h40" ${st}/><rect x="150" y="110" width="40" height="70" rx="8" fill="#fff" ${st}/><rect x="160" y="140" width="20" height="30" rx="4" fill="#3A3A4A" ${s3}/><path d="M86 90l14 14 14-14" fill="none" stroke="#8C97A6" stroke-width="5"/>`,
    litter:`<path d="M10 170q90-20 180 0v24H10z" fill="#7CC35A" ${s3}/>`+g(30,120,.3,`<rect x="20" y="20" width="60" height="90" rx="10" fill="#E53935" ${st}/>`)+at('bottle',80,120,50)+`<path d="M140 160l30-10 10 20-30 8z" fill="#fff" ${s3}/><path d="M60 176l16-6" stroke="#8B5A2B" stroke-width="6"/>`,
  });
  Z.clean=Z['pick up litter'];
  /* =================== UNITS 5 TO 8 (2026-12-20) =================== */
  const qm=(x,y,s,c)=>g(x,y,s||1,`<circle cx="0" cy="0" r="22" fill="${c||'#FFC83D'}" ${s3}/><text x="0" y="11" text-anchor="middle" ${F} font-size="32" fill="#16223F">?</text>`);
  const xm=(x,y,s)=>g(x,y,s||1,`<circle cx="0" cy="0" r="22" fill="#E53935" ${s3}/><path d="M-9 -9l18 18M9 -9l-18 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);
  const ok=(x,y,s)=>g(x,y,s||1,`<circle cx="0" cy="0" r="22" fill="#2EA44F" ${s3}/><path d="M-10 0l7 7 13-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
  const drop=(x,y,s)=>g(x,y,s||1,`<path d="M0 -16q-12 16-12 24a12 12 0 0 0 24 0q0-8-12-24z" fill="#5FA8E6" ${s3}/>`);
  const arrowR=(x,y,w,c)=>`<path d="M${x} ${y}h${w}M${x+w-14} ${y-14}l14 14-14 14" fill="none" stroke="${c||'#1E6FD9'}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const face=(x,y,r,mouth,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#FDB26B'}" ${st}/><circle cx="${x-r*.35}" cy="${y-r*.15}" r="${r*.1}" fill="${O}"/><circle cx="${x+r*.35}" cy="${y-r*.15}" r="${r*.1}" fill="${O}"/>${mouth}`;
  const steam=(x,y)=>`<path d="M${x} ${y}q-10-12 0-24t0-24M${x+20} ${y}q-10-12 0-24t0-24" fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`;
  const conf=(n,seed)=>{let o='';const C=['#E53935','#FFC83D','#1E6FD9','#2EA44F','#FF8FB8','#8E44AD'];for(let i=0;i<n;i++){const x=(i*53+seed*17)%190+5,y=(i*37+seed*29)%190+5;o+=`<rect x="${x}" y="${y}" width="10" height="5" rx="2" fill="${C[i%6]}" transform="rotate(${(i*47)%180} ${x} ${y})"/>`;}return o;};
  const sign=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="${Math.max(44,t.length*18)}" height="34" rx="8" fill="${c||'#fff'}" ${s3}/><text x="${x+Math.max(44,t.length*18)/2}" y="${y+25}" text-anchor="middle" ${F} font-size="22" fill="#16223F">${t}</text>`;
  /* U5L1 problems */
  Object.assign(Z,{
    'broken pencil':`<g transform="rotate(-20 70 100)"><rect x="10" y="84" width="90" height="30" fill="#FFC83D" ${st}/><rect x="10" y="84" width="20" height="30" fill="#FF8FB8" ${st}/><path d="M100 84l-8 10 8 6-6 8 6 6" fill="#FFC83D" ${s3}/></g>`+
      `<g transform="rotate(24 140 110)"><path d="M112 94l8 8-6 6 8 6-10 10h56v-30z" fill="#FFC83D" ${st}/><path d="M168 94l26 15-26 15z" fill="#F2D9A6" ${st}/><path d="M186 104l8 5-8 5z" fill="${O}"/></g>`+spark(100,60,1),
    'missing book':`<rect x="10" y="40" width="180" height="140" rx="6" fill="#C98B4E" ${st}/><rect x="22" y="52" width="156" height="116" fill="#8B5A2B" ${s3}/>`+
      [['#E53935',26,28],['#1E6FD9',56,24],['#2EA44F',82,30]].map(([c,x,w])=>`<rect x="${x}" y="62" width="${w-4}" height="106" fill="${c}" ${s3}/>`).join('')+`<rect x="148" y="62" width="26" height="106" fill="#FFC83D" ${s3}/><rect x="114" y="62" width="32" height="106" fill="#5C3A1E" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/>`+qm(130,110,1.1),
    'wet bag':`<path d="M50 60q0-30 50-30t50 30" fill="none" stroke="${O}" stroke-width="9"/><rect x="34" y="60" width="132" height="120" rx="20" fill="#1E6FD9" ${st}/><rect x="60" y="100" width="80" height="44" rx="8" fill="#5FA8E6" ${s3}/>`+drop(40,52,1)+drop(160,40,1.1)+drop(100,170,1)+drop(178,110,.8)+drop(22,130,.8),
    'lost key':g(10,30,.75,raw('key'))+qm(150,60,1.4),
    'torn page':`<path d="M30 20h70l-10 30 14 20-12 24 10 26-12 26 8 34H30z" fill="#fff" ${st}/><path d="M118 30h56v160h-60l-6-30 12-28-10-24 12-26-12-20z" fill="#fff" ${st} transform="rotate(8 150 100)"/><path d="M44 50h40M44 74h34M44 98h40M44 122h30" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    'flat ball':`<ellipse cx="100" cy="150" rx="84" ry="34" fill="#E53935" ${st}/><path d="M30 146q70-22 140 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M100 50v40M84 62l16 16 16-16" fill="none" stroke="#8C97A6" stroke-width="7" stroke-linecap="round"/><path d="M150 100q10-10 20-4" fill="none" stroke="#8C97A6" stroke-width="5" stroke-dasharray="4 7"/>`,
    "doesn't work":`<rect x="20" y="60" width="120" height="70" rx="12" fill="#3A3A4A" ${st}/><path d="M140 70l40-20v110l-40-20z" fill="#8C97A6" ${st}/><rect x="40" y="80" width="24" height="12" rx="4" fill="#8C97A6" ${s3}/>`+xm(80,160,1.3),
  });
  /* U5L2 feelings + needs */
  Object.assign(Z,{
    thirsty:face(76,110,52,`<path d="M58 140q18-12 36 0" fill="none" ${s3} stroke-width="5"/><path d="M72 142q4 16 8 0" fill="#FF6B6B" ${s3}/>`)+`<path d="M146 60h40l-6 100h-28z" fill="#EEF2F9" ${st}/><path d="M152 150h28" stroke="#5FA8E6" stroke-width="5"/>`+sunC(34,34,18),
    hungry:`<ellipse cx="100" cy="130" rx="86" ry="34" fill="#fff" ${st}/><ellipse cx="100" cy="126" rx="56" ry="18" fill="#EEF2F9" ${s3}/><path d="M16 60v40M8 60v24q8 10 16 0V60M176 56v66" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M176 56q14 10 0 34" fill="#8C97A6" ${s3}/>`+`<text x="100" y="62" text-anchor="middle" ${F} font-size="34" fill="#E53935">grrr...</text>`,
    freezing:face(100,110,56,`<path d="M74 144h52" stroke="${O}" stroke-width="5"/><path d="M78 138v12M90 138v12M102 138v12M114 138v12" stroke="${O}" stroke-width="3"/>`,'#BFE2FF')+
      `<path d="M30 90q-10 20 0 40M170 90q10 20 0 40" fill="none" stroke="#5FA8E6" stroke-width="5" stroke-linecap="round"/>`+g(36,40,1,`<path d="M0 -20v40M-17 -10l34 20M-17 10l34 -20" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round"/>`)+g(164,40,.8,`<path d="M0 -20v40M-17 -10l34 20M-17 10l34 -20" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round"/>`),
    'sore throat':face(100,84,58,`<path d="M80 114q20-12 40 0" fill="none" ${s3} stroke-width="5"/>`)+`<path d="M78 140h44v50H78z" fill="#FDB26B" ${st}/><path d="M80 156q20 14 40 0" fill="none" stroke="#E53935" stroke-width="9" stroke-linecap="round"/>`+g(160,150,1,`<path d="M-14 -14l8 8M14 -14l-8 8M0 -20v10" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`)+g(40,150,1,`<path d="M-14 -14l8 8M14 -14l-8 8M0 -20v10" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`),
    snack:at('apple',10,40,100)+`<rect x="110" y="70" width="70" height="70" rx="6" fill="#F2C46D" ${st}/>${[0,1,2].map(i=>[0,1,2].map(j=>`<circle cx="${126+i*19}" cy="${86+j*19}" r="3.5" fill="#C98B4E"/>`).join('')).join('')}<rect x="120" y="120" width="70" height="60" rx="6" fill="#F2C46D" ${st} transform="rotate(10 155 150)"/>`,
    nap:`<rect x="10" y="120" width="180" height="50" rx="10" fill="#8EC5F0" ${st}/><rect x="10" y="160" width="14" height="30" fill="#8B5A2B" ${s3}/><rect x="176" y="160" width="14" height="30" fill="#8B5A2B" ${s3}/><ellipse cx="54" cy="116" rx="38" ry="18" fill="#fff" ${st}/>`+
      `<text x="120" y="64" ${F} font-size="34" fill="#1E6FD9">Z</text><text x="146" y="44" ${F} font-size="26" fill="#1E6FD9">z</text><text x="166" y="28" ${F} font-size="20" fill="#1E6FD9">z</text>`,
    'warm drink':`<path d="M40 80h100v70q0 30-30 30H70q-30 0-30-30z" fill="#E53935" ${st}/><path d="M140 96q36 0 36 26t-36 26" fill="none" ${st} stroke-width="9"/><path d="M60 110h60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`+steam(76,66)+`<path d="M116 66q-10-12 0-24t0-24" fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
  });
  /* U5L3 help tasks */
  const hand=(x,y,s,r)=>g(x,y,s||1,`<path d="M-12 30v-40q0-10 8-10v-12q0-8 8-8t8 8v10q10-2 10 8v44z" fill="#FDB26B" ${st}/>`,r);
  Object.assign(Z,{
    'reach the shelf':`<rect x="20" y="70" width="160" height="16" fill="#C98B4E" ${st}/>`+at('box',56,10,70)+`<path d="M24 186h152" stroke="${O}" stroke-width="5"/>`+g(100,140,1,`<circle cx="0" cy="-20" r="16" fill="#FDB26B" ${s3}/><path d="M-16 0q0-14 16-14t16 14v30h-32z" fill="#2EA44F" ${s3}/><path d="M12 -4l20-60" stroke="#FDB26B" stroke-width="9" stroke-linecap="round"/><path d="M-6 30v16M6 30v16" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`)+`<path d="M150 110v40M140 120l10-12 10 12" fill="none" stroke="#E53935" stroke-width="6" stroke-linecap="round"/>`,
    'look for my glasses':at('glasses',10,70,120)+at('magnifier',90,40,110)+qm(40,40,1),
    'hold the box':at('box',30,20,140)+hand(30,140,1.1,-20)+hand(170,140,1.1,20),
    'move the table':at('table',20,40,160)+`<path d="M20 40h-10M40 60h-30" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"/>`+arrowR(120,30,60,'#E53935'),
    'tie my shoes':at('shoes',10,30,180)+`<path d="M70 100q-20-26 6-30q16 6-6 30q26-20 30 4q-8 14-30-4z" fill="none" stroke="#FFC83D" stroke-width="6" stroke-linecap="round"/><path d="M70 100l-20 30M70 100l14 32" stroke="#FFC83D" stroke-width="6" stroke-linecap="round"/>`,
    'of course':`<circle cx="100" cy="100" r="80" fill="#2EA44F" ${st}/><path d="M60 100l28 28 52-56" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  /* U5L4 solutions */
  Object.assign(Z,{
    'look again':at('magnifier',20,30,140)+`<path d="M168 70a30 30 0 1 1-24-30" fill="none" stroke="#2EA44F" stroke-width="9" stroke-linecap="round"/><path d="M136 26l16 14-18 10z" fill="#2EA44F" ${s3}/>`,
    'ask a friend':kid(60,140,2,'#EF8A68')+kid(150,140,2,'#5FA8E6')+`<path d="M30 20h60q12 0 12 12v24q0 12-12 12H56l-14 14 2-14H30q-12 0-12-12V32q0-12 12-12z" fill="#fff" ${s3}/><text x="60" y="56" text-anchor="middle" ${F} font-size="34" fill="#1E6FD9">?</text>`,
    'use another one':at('broken pencil',0,10,110)+arrowR(84,100,30,'#2EA44F')+`<g transform="rotate(-50 160 110)"><rect x="110" y="96" width="80" height="26" fill="#1E6FD9" ${st}/><path d="M190 96l24 13-24 13z" fill="#F2D9A6" ${st}/></g>`+ok(170,170,.9),
    'take a break':`<rect x="20" y="110" width="160" height="16" rx="4" fill="#C98B4E" ${st}/><rect x="20" y="80" width="160" height="16" rx="4" fill="#C98B4E" ${st}/><path d="M36 126v50M164 126v50" stroke="${O}" stroke-width="8" stroke-linecap="round"/>`+g(110,30,.5,`<path d="M40 80h100v70q0 30-30 30H70q-30 0-30-30z" fill="#fff" ${st}/>`)+`<path d="M138 50q-6-10 0-20M154 50q-6-10 0-20" fill="none" stroke="#8C97A6" stroke-width="4" stroke-linecap="round"/>`+g(40,30,.9,`<circle cx="20" cy="20" r="18" fill="#FFC83D" ${s3}/>`),
    'try again':`<path d="M160 100a60 60 0 1 1-20-46" fill="none" stroke="#1E6FD9" stroke-width="16" stroke-linecap="round"/><path d="M126 30l36 16-26 30z" fill="#1E6FD9" ${st}/><text x="100" y="118" text-anchor="middle" ${F} font-size="50" fill="#16223F">2</text>`,
    'be careful':`<path d="M100 20l86 150H14z" fill="#FFC83D" ${st} stroke-linejoin="round"/><path d="M100 70v50" stroke="${O}" stroke-width="16" stroke-linecap="round"/><circle cx="100" cy="146" r="9" fill="${O}"/>`,
    'that might help':`<path d="M100 20a54 54 0 0 1 30 98v18H70v-18a54 54 0 0 1 30-98z" fill="#FFE07A" ${st}/><rect x="70" y="140" width="60" height="28" rx="6" fill="#8C97A6" ${st}/>`+spark(30,40,1)+spark(170,50,1),
  });
  /* U6L1 transport */
  const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A3A4A" ${s3}/><circle cx="${x}" cy="${y}" r="${r*.4}" fill="#C8CED8"/>`;
  Object.assign(Z,{
    train:`<rect x="20" y="60" width="160" height="90" rx="18" fill="#E53935" ${st}/><path d="M20 90h160" stroke="${O}" stroke-width="4"/>${[0,1,2].map(i=>`<rect x="${34+i*50}" y="72" width="36" height="34" rx="6" fill="#BFE2FF" ${s3}/>`).join('')}<rect x="20" y="122" width="160" height="10" fill="#FFC83D"/>`+wheel(54,158,14)+wheel(100,158,14)+wheel(146,158,14)+`<path d="M6 176h188" stroke="#8C97A6" stroke-width="6"/>`,
    plane:`<path d="M20 110q0-20 30-20h110q30 0 30 20t-30 20H50q-30 0-30-20z" fill="#fff" ${st}/><path d="M90 98l-30-60h24l50 60zM90 122l-30 50h24l50-50z" fill="#1E6FD9" ${st}/><path d="M28 100l-10-34h18l20 30z" fill="#1E6FD9" ${st}/>${[0,1,2,3].map(i=>`<circle cx="${120+i*14}" cy="104" r="4" fill="#5FA8E6"/>`).join('')}`,
    taxi:`<path d="M20 130v-20q0-10 10-12l20-36q4-6 12-6h76q8 0 12 6l20 36q10 2 10 12v20z" fill="#FFC83D" ${st}/><rect x="80" y="38" width="40" height="20" rx="4" fill="#fff" ${s3}/><text x="100" y="54" text-anchor="middle" ${F} font-size="15" fill="#16223F">TAXI</text><path d="M60 98l14-28h50l14 28z" fill="#BFE2FF" ${s3}/><path d="M100 70v28" ${s3}/><path d="M24 116h152" stroke="${O}" stroke-width="3" stroke-dasharray="10 8"/>`+wheel(56,136,18)+wheel(144,136,18),
    subway:`<rect x="8" y="20" width="184" height="170" rx="16" fill="#3A3A4A" ${st}/><path d="M8 160h184" stroke="#8C97A6" stroke-width="6"/><rect x="40" y="50" width="120" height="104" rx="20" fill="#C8CED8" ${st}/><rect x="56" y="64" width="88" height="40" rx="8" fill="#BFE2FF" ${s3}/><circle cx="66" cy="130" r="8" fill="#FFE07A" ${s3}/><circle cx="134" cy="130" r="8" fill="#FFE07A" ${s3}/><rect x="70" y="38" width="60" height="18" rx="4" fill="#1E6FD9" ${s3}/><text x="100" y="53" text-anchor="middle" ${F} font-size="14" fill="#fff">M</text>`,
    ferry:wave(150,'#5FA8E6')+`<path d="M20 120h160l-20 40H40z" fill="#fff" ${st}/><rect x="50" y="86" width="100" height="34" rx="6" fill="#E53935" ${st}/>${[0,1,2,3].map(i=>`<circle cx="${66+i*22}" cy="103" r="6" fill="#BFE2FF" ${s3}/>`).join('')}<rect x="80" y="60" width="40" height="26" fill="#FFC83D" ${st}/><path d="M24 136h152" stroke="#1E6FD9" stroke-width="5"/>`,
    'on foot':at('shoes',0,70,120)+at('footprints',90,0,110),
    'by bus':raw('bus'),
  });
  Object.assign(Z,{'by plane':Z.plane,'by taxi':Z.taxi,'by subway':Z.subway,'by ferry':Z.ferry,'by train':Z.train,travel:Z.plane});
  /* U6L2 destinations */
  Object.assign(Z,{
    'big city':frame('#BFE2FF',`<rect x="10" y="80" width="40" height="110" fill="#5C6B82" ${s3}/><rect x="56" y="40" width="44" height="150" fill="#7A8AA3" ${s3}/><rect x="106" y="70" width="40" height="120" fill="#5C6B82" ${s3}/><rect x="150" y="30" width="44" height="160" fill="#8C97A6" ${s3}/>`+
      [[18,90],[30,90],[18,110],[30,110],[64,52],[82,52],[64,74],[82,74],[64,96],[82,96],[114,80],[128,80],[114,102],[128,102],[158,42],[176,42],[158,64],[176,64],[158,86],[176,86]].map(([x,y])=>`<rect x="${x}" y="${y}" width="10" height="12" fill="#FFE07A"/>`).join('')),
    countryside:frame('#D6F0FF',`<path d="M0 120q60-40 120-10t80 0v90H0z" fill="#7CC35A" ${s3}/><path d="M0 150q80-30 200 10v40H0z" fill="#2EA44F" ${s3}/><rect x="120" y="96" width="44" height="34" fill="#E53935" ${s3}/><path d="M116 98l26-22 26 22z" fill="#8B5A2B" ${s3}/>`+pine(40,96,.5)+pine(70,90,.4)+sunC(160,46,18)),
    castle:frame('#D6F0FF',`<rect x="40" y="80" width="120" height="110" fill="#C8CED8" ${s3}/><rect x="20" y="50" width="40" height="140" fill="#AEB6C4" ${s3}/><rect x="140" y="50" width="40" height="140" fill="#AEB6C4" ${s3}/>`+
      [20,32,44,140,152,164].map(x=>`<rect x="${x}" y="40" width="10" height="12" fill="#AEB6C4" ${s3}/>`).join('')+`<path d="M80 190v-40q20-24 40 0v40z" fill="#8B5A2B" ${s3}/><path d="M40 50l-20-20M40 50V20" stroke="${O}" stroke-width="3"/><path d="M40 20h24l-6 8 6 8H40z" fill="#E53935" ${s3}/><rect x="32" y="80" width="14" height="20" rx="6" fill="#3A3A4A"/><rect x="154" y="80" width="14" height="20" rx="6" fill="#3A3A4A"/>`),
    'theme park':frame('#D6F0FF',`<circle cx="70" cy="100" r="56" fill="none" stroke="#8E44AD" stroke-width="6"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180,x=70+56*Math.cos(r),y=100+56*Math.sin(r);return `<path d="M70 100L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#8E44AD" stroke-width="3"/><rect x="${(x-8).toFixed(1)}" y="${(y-4).toFixed(1)}" width="16" height="14" rx="3" fill="${['#E53935','#FFC83D','#1E6FD9','#2EA44F'][a/45%4]}" ${s3}/>`;}).join('')}<path d="M70 100l-24 90M70 100l24 90" stroke="${O}" stroke-width="5"/>`+
      `<path d="M120 190V120q20-60 40-20q14 30 34-40" fill="none" stroke="#E53935" stroke-width="7"/><path d="M120 190V120M150 190v-80M180 190V90" stroke="#8C97A6" stroke-width="4"/>`),
    'the beach':raw('beach'),'the mountains':raw('mountain'),'an island':raw('island'),'a museum':raw('museum'),
  });
  /* U6L3 journey actions */
  const tkt=`<path d="M20 60h160v24a16 16 0 0 0 0 32v24H20v-24a16 16 0 0 0 0-32z" fill="#FFC83D" ${st}/><path d="M140 64v72" stroke="${O}" stroke-width="3" stroke-dasharray="6 6"/><path d="M40 86h80M40 110h60" stroke="#16223F" stroke-width="6" stroke-linecap="round"/>`;
  const mapS=`<path d="M14 40l56-20 60 20 56-20v140l-56 20-60-20-56 20z" fill="#F7EBC8" ${st}/><path d="M70 20v140M130 40v140" stroke="${O}" stroke-width="3"/><path d="M30 130q30-40 60-20t60-50" fill="none" stroke="#E53935" stroke-width="5" stroke-dasharray="8 8"/><path d="M150 52l8 8M158 52l-8 8" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`;
  const door=(inner)=>`<rect x="10" y="20" width="110" height="160" rx="10" fill="#E53935" ${st}/><rect x="26" y="40" width="78" height="126" fill="#BFE2FF" ${s3}/><path d="M65 40v126" stroke="${O}" stroke-width="3"/><path d="M4 186h192" stroke="#8C97A6" stroke-width="6"/>`+inner;
  Object.assign(Z,{
    ticket:tkt,map:mapS,
    'buy a ticket':g(0,-10,.8,tkt)+`<rect x="110" y="110" width="80" height="50" rx="8" fill="#2EA44F" ${st}/><circle cx="150" cy="135" r="14" fill="#7CC35A" ${s3}/>`+hand(50,150,1.1,-10),
    'pack a bag':`<rect x="20" y="80" width="160" height="100" rx="14" fill="#1E6FD9" ${st}/><path d="M80 80V60q0-10 10-10h20q10 0 10 10v20" fill="none" ${st} stroke-width="8"/><path d="M20 112h160" stroke="${O}" stroke-width="4"/>`+g(30,26,.35,raw('T-shirt'))+at('camera',100,20,70)+`<path d="M100 76v24" stroke="#fff" stroke-width="0"/>`,
    'check a map':mapS+at('magnifier',100,90,100),
    'get on':door(``)+g(150,120,1.4,`<circle cx="0" cy="-30" r="12" fill="#FDB26B" ${s3}/><path d="M-12 0q0-18 12-18t12 18v20h-24z" fill="#2EA44F" ${s3}/><path d="M-6 20v16M6 20v16" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`)+`<path d="M120 60h-40M94 46l-14 14 14 14" fill="none" stroke="#2EA44F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    'get off':door(``)+g(150,120,1.4,`<circle cx="0" cy="-30" r="12" fill="#FDB26B" ${s3}/><path d="M-12 0q0-18 12-18t12 18v20h-24z" fill="#5FA8E6" ${s3}/><path d="M-6 20v16M6 20v16" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`)+arrowR(84,60,60,'#E53935'),
    arrive:`<path d="M6 180h188" stroke="${O}" stroke-width="5"/><rect x="100" y="70" width="90" height="110" fill="#FFE0B8" ${st}/><path d="M92 74l53-40 53 40z" fill="#E53935" ${st}/><rect x="130" y="130" width="30" height="50" fill="#8B5A2B" ${s3}/>`+g(10,100,.45,raw('train'))+arrowR(10,60,70,'#2EA44F')+ok(160,30,.7),
    leave:`<path d="M6 180h188" stroke="${O}" stroke-width="5"/><rect x="10" y="70" width="90" height="110" fill="#FFE0B8" ${st}/><path d="M2 74l53-40 53 40z" fill="#E53935" ${st}/><rect x="40" y="130" width="30" height="50" fill="#8B5A2B" ${s3}/>`+g(100,100,.45,raw('train'))+arrowR(120,60,64,'#E53935')+motion(100,130),
  });
  /* U6L4 trip recount (past) */
  Object.assign(Z,{
    traveled:at('plane',0,10,150)+`<rect x="120" y="110" width="70" height="80" rx="10" fill="#8E44AD" ${st}/><path d="M140 110V96h30v14" fill="none" ${st}/><path d="M130 130h50M130 150h50" stroke="#fff" stroke-width="4"/>`,
    'tried new food':`<ellipse cx="100" cy="150" rx="84" ry="26" fill="#fff" ${st}/>${[[60,132],[100,124],[140,132]].map(([x,y])=>`<path d="M${x-24} ${y}q24-30 48 0q-24 14-48 0z" fill="#FFF4D6" ${s3}/><path d="M${x-10} ${y-12}l4 8M${x} ${y-14}v8M${x+10} ${y-12}l-4 8" ${s3}/>`).join('')}<path d="M120 20l-30 100M146 24l-40 96" stroke="#8B5A2B" stroke-width="7" stroke-linecap="round"/>`+spark(30,40,1),
    enjoyed:face(90,106,64,`<path d="M58 124q32 36 64 0z" fill="#fff" ${st}/>`)+`<path d="M170 40q-12-12-20 0q-8 12 20 30q28-18 20-30q-8-12-20 0z" fill="#FF6B9A" ${s3}/>`,
    exciting:frame('#D6F0FF',`<path d="M0 180q30-160 70-60t60-60t70 80" fill="none" stroke="#E53935" stroke-width="8"/><path d="M20 190v-60M60 190V110M100 190v-70M140 190V80M180 190v-60" stroke="#8C97A6" stroke-width="4"/>`+g(84,94,1,`<rect x="-26" y="-14" width="52" height="24" rx="6" fill="#FFC83D" ${s3}/><circle cx="-12" cy="-22" r="8" fill="#FDB26B" ${s3}/><circle cx="12" cy="-22" r="8" fill="#FDB26B" ${s3}/><path d="M-20 -30l-8-12M20 -30l8-12" stroke="#FDB26B" stroke-width="5" stroke-linecap="round"/>`,-30)),
    'bought a souvenir':`<circle cx="90" cy="86" r="62" fill="#D6F0FF" ${st}/><path d="M50 90l20-30 20 30M80 90l20-40 20 40" fill="#fff" ${s3}/>${[[60,50],[110,40],[80,110],[120,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff" ${s3}/>`).join('')}<path d="M40 150h100l-10 36H50z" fill="#8B5A2B" ${st}/>`+at('shopbag',130,100,70),
    'stayed at a hotel':`<rect x="40" y="30" width="120" height="160" fill="#5FA8E6" ${st}/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${56+c*34}" y="${44+r*30}" width="22" height="18" fill="#FFE07A" ${s3}/>`).join('')).join('')}<rect x="84" y="160" width="32" height="30" fill="#8B5A2B" ${s3}/><rect x="60" y="10" width="80" height="28" rx="6" fill="#E53935" ${st}/><text x="100" y="32" text-anchor="middle" ${F} font-size="20" fill="#fff">HOTEL</text>`,
  });
  Z['took photos']=Z['taking photos'];Z.saw=Z.saw||raw('eye');
  /* U7L1 celebrations */
  const bunting=(y,n)=>`<path d="M0 ${y}q100 30 200 0" fill="none" stroke="${O}" stroke-width="3"/>`+Array.from({length:n},(_,i)=>{const x=10+i*(180/(n-1)),yy=y+Math.sin(i/(n-1)*Math.PI)*14;return `<path d="M${x-10} ${yy}h20l-10 22z" fill="${['#E53935','#FFC83D','#1E6FD9','#2EA44F'][i%4]}" ${s3}/>`;}).join('');
  const burst=(x,y,s,c)=>g(x,y,s,Array.from({length:10},(_,i)=>`<path d="M0 0L${(Math.cos(i*.628)*40).toFixed(1)} ${(Math.sin(i*.628)*40).toFixed(1)}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="${(Math.cos(i*.628)*46).toFixed(1)}" cy="${(Math.sin(i*.628)*46).toFixed(1)}" r="5" fill="${c}"/>`).join(''));
  Object.assign(Z,{
    'New Year':`<rect x="10" y="10" width="180" height="180" rx="16" fill="#1E2A5A" ${st}/>`+burst(60,60,.7,'#FFC83D')+burst(150,70,.55,'#FF6B9A')+`<text x="100" y="168" text-anchor="middle" ${F} font-size="46" fill="#fff">1/1</text>`,
    festival:`<rect x="0" y="0" width="200" height="200" rx="16" fill="#FFF3D6"/>`+bunting(30,7)+`<path d="M20 190v-70l40-24 40 24v70z" fill="#FF8FB8" ${st}/><path d="M100 190v-70l40-24 40 24v70z" fill="#5FA8E6" ${st}/><rect x="36" y="140" width="48" height="30" fill="#fff" ${s3}/><rect x="116" y="140" width="48" height="30" fill="#fff" ${s3}/>`+[[60,96],[140,96]].map(([x,y])=>`<ellipse cx="${x}" cy="${y-30}" rx="14" ry="18" fill="#E53935" ${s3}/>`).join(''),
    parade:`<path d="M0 186h200" stroke="#8C97A6" stroke-width="6"/>`+g(60,120,1.1,`<path d="M-30 -20v44q0 12 30 12t30-12v-44" fill="#E53935" ${st}/><ellipse cx="0" cy="-20" rx="30" ry="10" fill="#fff" ${st}/><path d="M-30 -6l60 24M30 -6l-60 24" stroke="#FFC83D" stroke-width="4"/>`)+`<path d="M30 70l26 30M90 70l-26 30" stroke="#C98B4E" stroke-width="7" stroke-linecap="round"/>`+
      `<path d="M140 186V40" stroke="#8B5A2B" stroke-width="6"/><path d="M140 40h50l-10 20 10 20h-50z" fill="#FFC83D" ${st}/>`+note(110,50,.6)+conf(14,3),
    'sports day':`<path d="M100 20v60" stroke="#1E6FD9" stroke-width="16"/><path d="M60 20l40 60 40-60" fill="none" stroke="#E53935" stroke-width="16" stroke-linejoin="round"/><circle cx="100" cy="120" r="48" fill="#FFC83D" ${st}/><circle cx="100" cy="120" r="32" fill="none" stroke="#E0A800" stroke-width="5"/><text x="100" y="138" text-anchor="middle" ${F} font-size="46" fill="#16223F">1</text>`,
    'family day':`<rect x="0" y="0" width="200" height="200" rx="16" fill="#FFF3D6"/><path d="M0 160h200v40H0z" fill="#7CC35A"/>`+kid(40,150,1.8,'#2EA44F')+kid(160,150,1.8,'#8E44AD')+kid(84,160,1.2,'#FF8FB8')+kid(118,160,1.2,'#1E6FD9')+`<path d="M100 40q-14-14-24 0q-10 14 24 36q34-22 24-36q-10-14-24 0z" fill="#FF6B9A" ${s3}/>`,
    fireworks:`<rect x="0" y="0" width="200" height="200" rx="16" fill="#1E2A5A"/>`+burst(60,70,.9,'#FFC83D')+burst(140,60,.7,'#FF6B9A')+burst(120,140,.6,'#5FA8E6')+burst(44,150,.45,'#7CC35A'),
    celebrate:`<path d="M30 180l40-110 70 70z" fill="#FFC83D" ${st}/><path d="M48 132l38 38M60 100l50 50" stroke="#E53935" stroke-width="7"/>`+conf(26,7)+`<path d="M110 60q20-30 50-20M130 90q30-10 50 10M90 40q0-20 20-30" fill="none" stroke="#8E44AD" stroke-width="5" stroke-linecap="round"/>`,
    birthday:raw('cake'),
  });
  /* U7L2 getting ready */
  Object.assign(Z,{
    decorate:`<rect x="0" y="0" width="200" height="200" rx="16" fill="#FFF3D6"/>`+bunting(40,7)+bunting(90,6)+`<path d="M100 120l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="#FFC83D" ${st}/>`,
    'invite friends':raw('invitation')||'',
    'blow up balloons':at('balloon',20,10,110)+at('balloon',80,0,100)+`<path d="M150 150q20 0 30-20" fill="none" stroke="#8C97A6" stroke-width="5" stroke-dasharray="6 8"/>`+face(150,160,26,`<circle cx="150" cy="170" r="7" fill="${O}"/>`),
    'wrap presents':`<rect x="30" y="80" width="140" height="100" rx="6" fill="#8E44AD" ${st}/><rect x="90" y="80" width="20" height="100" fill="#FFC83D" ${s3}/><rect x="30" y="118" width="140" height="20" fill="#FFC83D" ${s3}/><path d="M100 80q-40-40-46-8q4 16 46 8q40-40 46-8q-4 16-46 8z" fill="#FFC83D" ${st}/>`,
    'make a banner':`<path d="M10 40h180v70H10z" fill="#fff" ${st}/><text x="100" y="88" text-anchor="middle" ${F} font-size="36" fill="#E53935">HOORAY!</text><path d="M10 40l-6-14M190 40l6-14" stroke="${O}" stroke-width="3"/>`+g(110,110,1,`<rect x="0" y="0" width="16" height="70" fill="#1E6FD9" ${s3} transform="rotate(-30)"/>`)+at('crayon',20,120,70),
    'get ready':`<rect x="30" y="20" width="140" height="170" rx="12" fill="#fff" ${st}/><rect x="70" y="10" width="60" height="22" rx="6" fill="#8C97A6" ${st}/>`+[0,1,2,3].map(i=>tick(60,60+i*34,i<2)+`<path d="M82 ${60+i*34}h66" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"/>`).join(''),
  });
  /* U7L3 opinions */
  Object.assign(Z,{
    'best part':`<path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" ${st}/><text x="100" y="128" text-anchor="middle" ${F} font-size="54" fill="#16223F">1</text>`+spark(30,30,1)+spark(176,150,.9),
    funny:face(100,104,72,`<path d="M64 120q36 48 72 0z" fill="#fff" ${st}/><path d="M66 82q12-12 24 0M110 82q12-12 24 0" fill="none" ${s3} stroke-width="5"/>`,'#FFC83D').replace(/<circle cx="[\d.]+" cy="[\d.]+" r="7.2" fill="#1A1A1A"\/>/g,'')+`<text x="150" y="40" ${F} font-size="26" fill="#E53935">ha!</text><text x="6" y="44" ${F} font-size="22" fill="#E53935">ha!</text>`,
    delicious:`<path d="M30 150l70-100 70 100z" fill="#FFF4D6" ${st}/><path d="M30 150h140v20H30z" fill="#FF8FB8" ${st}/><path d="M64 100h72" stroke="#FF8FB8" stroke-width="10"/><circle cx="100" cy="52" r="12" fill="#E53935" ${s3}/>`+`<text x="100" y="196" text-anchor="middle" ${F} font-size="28" fill="#E53935">yum!</text>`,
    amazing:`<path d="M100 10l18 50 52-18-32 44 46 28-54 6 6 54-36-40-36 40 6-54-54-6 46-28-32-44 52 18z" fill="#FF8C1A" ${st}/><text x="100" y="118" text-anchor="middle" ${F} font-size="40" fill="#fff">WOW</text>`,
    colorful:`<path d="M20 160a80 80 0 0 1 160 0" fill="none" stroke="#E53935" stroke-width="14"/><path d="M34 160a66 66 0 0 1 132 0" fill="none" stroke="#FF8C1A" stroke-width="14"/><path d="M48 160a52 52 0 0 1 104 0" fill="none" stroke="#FFC83D" stroke-width="14"/><path d="M62 160a38 38 0 0 1 76 0" fill="none" stroke="#2EA44F" stroke-width="14"/><path d="M76 160a24 24 0 0 1 48 0" fill="none" stroke="#1E6FD9" stroke-width="14"/>`+conf(10,2),
    loud:`<path d="M30 80h30l40-36v112l-40-36H30z" fill="#3A3A4A" ${st}/><path d="M120 70q20 30 0 60M140 50q36 50 0 100M160 30q50 70 0 140" fill="none" stroke="#E53935" stroke-width="8" stroke-linecap="round"/>`,
    music:raw('music'),games:raw('ball'),
  });
  /* U7L4 retelling */
  const line3=(on)=>`<path d="M20 100h160" stroke="#8C97A6" stroke-width="10" stroke-linecap="round"/>`+[30,100,170].map((x,i)=>`<circle cx="${x}" cy="100" r="${i===on?24:14}" fill="${i===on?'#FFC83D':'#fff'}" ${st}/>`).join('');
  Object.assign(Z,{
    'at the beginning':line3(0)+`<path d="M30 60V20M30 20h30l-8 10 8 10H30" fill="#2EA44F" ${s3}/>`,
    later:line3(1)+at('clock3',70,120,60),
    'in the end':line3(2)+`<path d="M170 60V20" stroke="${O}" stroke-width="4"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${170+c*10}" y="${20+r*10}" width="10" height="10" fill="${(r+c)%2?'#fff':'#16223F'}"/>`).join('')).join('')}<rect x="170" y="20" width="30" height="30" fill="none" ${s3}/>`,
    remember:face(70,130,50,`<path d="M52 150q18 14 36 0" fill="none" ${s3} stroke-width="5"/>`)+`<circle cx="104" cy="80" r="8" fill="#fff" ${s3}/><circle cx="118" cy="62" r="11" fill="#fff" ${s3}/><path d="M120 10h66q10 0 10 10v44q0 10-10 10h-66q-10 0-10-10V20q0-10 10-10z" fill="#fff" ${st}/>`+at('cake',128,14,56),
    'favorite moment':`<rect x="20" y="30" width="160" height="130" rx="6" fill="#fff" ${st}/><rect x="34" y="44" width="132" height="90" fill="#D6F0FF" ${s3}/>`+g(40,40,.66,raw('fireworks').replace('fill="#1E2A5A"/>','fill="#1E2A5A" opacity="1"/>'))+`<path d="M160 150q-14-14-24 0q-10 14 24 36q34-22 24-36q-10-14-24 0z" fill="#FF6B9A" ${s3}/>`,
    'photo album':`<rect x="20" y="40" width="160" height="130" rx="10" fill="#1E6FD9" ${st}/><path d="M100 40v130" stroke="${O}" stroke-width="5"/><rect x="34" y="56" width="54" height="40" fill="#fff" ${s3}/><rect x="34" y="110" width="54" height="40" fill="#fff" ${s3}/><rect x="112" y="56" width="54" height="40" fill="#fff" ${s3}/><rect x="112" y="110" width="54" height="40" fill="#fff" ${s3}/>`+sunC(50,72,7)+`<path d="M120 92l14-20 14 20z" fill="#2EA44F"/>`,
    first:Z.first,next:Z.next,'after that':Z['after that'],finally:Z.finally,
  });
  /* U8L1 adventure choices */
  Object.assign(Z,{
    adventure:frame('#D6F0FF',mtn(60,200,140,120)+mtn(150,200,130,150,'#9AA6B8')+pine(30,150,.6)+pine(176,160,.5)+`<path d="M90 200q10-40 40-50t30-50" fill="none" stroke="#FFC83D" stroke-width="5" stroke-dasharray="8 8"/><path d="M150 90V60M150 60h26l-6 8 6 8h-26" fill="#E53935" ${s3}/>`),
    explore:raw('footprints').replace(/<path d="M150[^>]*>/,'')+at('magnifier',90,70,110),
    destination:mapS.replace(/<path d="M150 52[^>]*>/,'')+g(150,40,1,`<path d="M0 30q-24-26-24-40a24 24 0 0 1 48 0q0 14-24 40z" fill="#E53935" ${st}/><circle cx="0" cy="-10" r="8" fill="#fff" ${s3}/>`),
    activity:[['camping',0,0],['fishing',100,0],['cycling',0,100],['taking photos',100,100]].map(([k,x,y])=>`<rect x="${x+4}" y="${y+4}" width="92" height="92" rx="12" fill="#fff" ${s3}/>`+at(k,x+10,y+10,80)).join(''),
    vote:kid(40,150,1.8,'#2EA44F')+kid(100,150,1.8,'#1E6FD9')+kid(160,150,1.8,'#8E44AD')+`<path d="M52 96l10-50M112 96l10-50M172 96l10-50" stroke="#FDB26B" stroke-width="9" stroke-linecap="round"/>`+`<rect x="70" y="10" width="60" height="30" rx="6" fill="#FFC83D" ${s3}/><text x="100" y="32" text-anchor="middle" ${F} font-size="20" fill="#16223F">3</text>`,
    choose:`<path d="M100 196V40" stroke="#8B5A2B" stroke-width="12"/><path d="M100 50h76l16 16-16 16h-76z" fill="#2EA44F" ${st}/><path d="M100 96H24l-16 16 16 16h76z" fill="#1E6FD9" ${st}/>`+qm(100,26,1),
    forest:Z.forest||raw('forest'),
  });
  /* U8L2 packing */
  Object.assign(Z,{
    flashlight:`<g transform="rotate(-20 100 100)"><rect x="20" y="84" width="100" height="40" rx="10" fill="#1E6FD9" ${st}/><path d="M120 76h30v56h-30z" fill="#8C97A6" ${st}/><rect x="56" y="94" width="20" height="20" rx="4" fill="#E53935" ${s3}/><path d="M150 76l46-30v116l-46-30z" fill="#FFF3B0" opacity=".9"/></g>`,
    sunscreen:`<rect x="50" y="50" width="90" height="134" rx="20" fill="#FFC83D" ${st}/><rect x="74" y="22" width="42" height="30" rx="6" fill="#FF8C1A" ${st}/>`+sunC(95,100,22,'#FF8C1A')+`<text x="95" y="160" text-anchor="middle" ${F} font-size="22" fill="#16223F">SPF</text>`+drop(160,80,1),
    compass:`<circle cx="100" cy="104" r="76" fill="#C98B4E" ${st}/><circle cx="100" cy="104" r="60" fill="#fff" ${st}/><path d="M100 54l14 50-14 50-14-50z" fill="#E53935" ${s3}/><path d="M100 104l14 0-14 50-14-50z" fill="#3A3A4A"/><text x="100" y="70" text-anchor="middle" ${F} font-size="18" fill="#16223F" dy="-4">N</text><rect x="90" y="18" width="20" height="14" rx="4" fill="#C98B4E" ${s3}/>`,
    'sleeping bag':`<path d="M40 30h120q20 0 20 20v120q0 20-20 20H40q-20 0-20-20V50q0-20 20-20z" fill="#2EA44F" ${st}/><path d="M30 60h140" stroke="#1A5C34" stroke-width="20"/><path d="M150 60v110" stroke="#FFC83D" stroke-width="6" stroke-dasharray="4 6"/>`+`<ellipse cx="90" cy="60" rx="40" ry="16" fill="#8EC5F0" ${s3}/>`,
    'first aid kit':`<rect x="20" y="60" width="160" height="116" rx="14" fill="#fff" ${st}/><path d="M74 60V40h52v20" fill="none" ${st}/><path d="M86 90h28v24h24v28h-24v24H86v-24H62v-28h24z" fill="#E53935" ${s3}/>`,
    binoculars:`<rect x="30" y="60" width="56" height="110" rx="20" fill="#3A3A4A" ${st}/><rect x="114" y="60" width="56" height="110" rx="20" fill="#3A3A4A" ${st}/><rect x="80" y="80" width="40" height="40" fill="#55556A" ${st}/><circle cx="58" cy="150" r="20" fill="#BFE2FF" ${s3}/><circle cx="142" cy="150" r="20" fill="#BFE2FF" ${s3}/>`,
    "don't forget":`<rect x="30" y="20" width="140" height="160" rx="10" fill="#FFE07A" ${st}/><path d="M60 60h80M60 90h80M60 120h50" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"/><text x="100" y="168" text-anchor="middle" ${F} font-size="44" fill="#E53935">!</text><circle cx="100" cy="20" r="10" fill="#E53935" ${s3}/>`,
  });
  /* U8L3 adventure scene */
  Object.assign(Z,{
    bridge:frame('#D6F0FF',wave(150,'#5FA8E6')+`<path d="M0 130q100-50 200 0" fill="none" stroke="#8B5A2B" stroke-width="12"/><path d="M0 100q100-50 200 0" fill="none" stroke="#C98B4E" stroke-width="5"/>${[20,50,80,110,140,170].map(x=>`<path d="M${x} ${100-Math.sin(x/200*Math.PI)*36}v30" stroke="#C98B4E" stroke-width="4"/>`).join('')}`),
    path:frame('#D6F0FF',`<rect x="0" y="80" width="200" height="120" fill="#7CC35A"/><path d="M80 200q10-60 30-80t10-40h14q4 20-10 40t-14 80z" fill="#F2C46D" ${s3}/>`+pine(30,90,.6)+pine(170,100,.6)+pine(60,60,.4)+pine(150,60,.4)),
    shelter:frame('#BFC8D6',`<path d="M10 190l90-110 90 110z" fill="#E53935" ${st}/><path d="M100 80v110" stroke="${O}" stroke-width="4"/><path d="M100 120l-26 70h52z" fill="#8B1F23" ${s3}/>`+[20,60,140,180,40,160].map((x,i)=>`<path d="M${x} ${20+i*12}l-6 14" stroke="#1E6FD9" stroke-width="4" stroke-linecap="round"/>`).join('')),
    slippery:`<path d="M10 170q90-30 180 0v20H10z" fill="#5FA8E6" ${st}/>`+g(100,110,1.4,`<circle cx="0" cy="-30" r="12" fill="#FDB26B" ${s3}/><path d="M-12 0q0-18 12-18t12 18v10h-24z" fill="#2EA44F" ${s3}/><path d="M-6 10l-20 18M6 10l24 10M-12 -6l-20-10M12 -6l20-14" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`,-18)+`<path d="M40 150q10-10 20 0M140 156q10-10 20 0" fill="none" stroke="#fff" stroke-width="4"/>`+spark(160,60,.8),
    'cross the bridge':'',
    'follow the path':'',
    rain:frame('#BFC8D6',[20,50,80,110,140,170,35,95,155].map((x,i)=>`<path d="M${x} ${30+(i%3)*40}l-8 18" stroke="#1E6FD9" stroke-width="5" stroke-linecap="round"/>`).join('')),
    'starts to rain':raw('rainy'),
  });
  Z['cross the bridge']=Z.bridge+g(100,96,1,`<circle cx="0" cy="-30" r="12" fill="#FDB26B" ${s3}/><path d="M-12 0q0-18 12-18t12 18v10h-24z" fill="#FFC83D" ${s3}/><path d="M-6 10v12M6 10v12" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`)+arrowR(130,60,50,'#E53935');
  Z['follow the path']=Z.path+arrowR(110,40,50,'#E53935').replace('M110 40h50','M110 40h50');
  /* U8L4 final story */
  Object.assign(Z,{
    'planned a trip':at('map',0,20,130)+at('calendar',110,70,90),
    'by train':Z.train,'saw a waterfall':raw('waterfall'),'it started to rain':raw('rainy'),'found a cave':raw('cave'),
    'in the end':Z['in the end'],
  });
  const svg0=B2.svg,has0=B2.has;
  B2.svg=(k,o)=>Z[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${Z[k]}</svg>`:svg0(k,o);
  B2.has=k=>!!Z[k]||has0(k);
  B4.raw=raw;B4.week7=week7;B4.kid=kid;

})();
