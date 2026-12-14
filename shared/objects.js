/* Cleverspeak classroom objects (shared by every lesson).
   Simple original drawings in the house style: flat colours, #1A1A1A outline, rounded shapes.
   Use: CSObj.svg('pencil') returns an <svg> string (200 x 200 view box). CSObj.room() returns the classroom backdrop
   (1600 x 816, sits under the 84 px top bar). Colour drawings: CSObj.svg('crayon','','#E53935') (crayon, pencil, marker, bag, balloon, pot, blob, sheet).
   CSObj.word(k) = "pencil", CSObj.a(k) = "a pencil" / "an eraser".
   Keep this file ES2017 (older Safari). */
(function(){
  var O='#1A1A1A',SW=5;
  var st='stroke="'+O+'" stroke-width="'+SW+'" stroke-linejoin="round" stroke-linecap="round"';
  var ART={
    pencil:'<g transform="rotate(-32 100 100)">'+
      '<rect x="14" y="86" width="22" height="28" rx="8" fill="#FD8AA6" '+st+'/>'+
      '<rect x="32" y="85" width="16" height="30" fill="#C9CED6" '+st+'/><path d="M38 86v28M43 86v28" stroke="'+O+'" stroke-width="2"/>'+
      '<rect x="46" y="85" width="102" height="30" fill="#FFC83D" '+st+'/><path d="M48 95h98M48 105h98" stroke="#E0A400" stroke-width="3"/>'+
      '<path d="M148 85l36 15-36 15z" fill="#F4C99A" '+st+'/><path d="M172 95l12 5-12 5z" fill="'+O+'"/></g>',
    pen:'<g transform="rotate(-32 100 100)">'+
      '<rect x="40" y="88" width="112" height="24" rx="10" fill="#2467C9" '+st+'/>'+
      '<path d="M152 90l24 10-24 10z" fill="#C9CED6" '+st+'/><path d="M176 100l8 0" stroke="'+O+'" stroke-width="5" stroke-linecap="round"/>'+
      '<rect x="14" y="84" width="62" height="32" rx="12" fill="#0E3F8F" '+st+'/>'+
      '<path d="M30 84v-8h38v8" fill="#C9CED6" '+st+'/><rect x="30" y="76" width="40" height="6" rx="3" fill="#C9CED6" stroke="'+O+'" stroke-width="3"/>'+
      '<path d="M92 94h44" stroke="#8EC5F0" stroke-width="4" stroke-linecap="round"/></g>',
    eraser:'<g transform="rotate(-14 100 100)">'+
      '<path d="M40 76h122a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V84a8 8 0 0 1 8-8z" fill="#FD8AA6" '+st+'/>'+
      '<path d="M92 76h46v56H92z" fill="#8EC5F0" '+st+'/><path d="M100 92h30M100 104h22" stroke="#FDF1EA" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="M44 88h30" stroke="#FFD0DC" stroke-width="5" stroke-linecap="round"/></g>',
    ruler:'<g transform="rotate(-20 100 100)">'+
      '<rect x="6" y="78" width="188" height="44" rx="5" fill="#9ED36A" '+st+'/>'+
      '<path d="M22 80v14M38 80v9M54 80v14M70 80v9M86 80v14M102 80v9M118 80v14M134 80v9M150 80v14M166 80v9M182 80v14" stroke="'+O+'" stroke-width="3" stroke-linecap="round"/>'+
      '<circle cx="100" cy="108" r="5" fill="#FDF1EA" stroke="'+O+'" stroke-width="3"/></g>',
    notebook:'<g transform="rotate(-6 100 100)">'+
      '<rect x="48" y="26" width="112" height="150" rx="10" fill="#EF8A68" '+st+'/>'+
      '<rect x="76" y="54" width="66" height="30" rx="6" fill="#FDF1EA" '+st+'/><path d="M86 66h46M86 74h30" stroke="#8EC5F0" stroke-width="4" stroke-linecap="round"/>'+
      '<path d="M48 44h-10M48 68h-10M48 92h-10M48 116h-10M48 140h-10M48 164h-10" stroke="#C9CED6" stroke-width="7" stroke-linecap="round"/>'+
      '<path d="M48 44h-10M48 68h-10M48 92h-10M48 116h-10M48 140h-10M48 164h-10" stroke="'+O+'" stroke-width="2" stroke-linecap="round" opacity=".55"/></g>',
    desk:'<rect x="14" y="62" width="172" height="20" rx="5" fill="#C98B4E" '+st+'/>'+
      '<rect x="26" y="82" width="12" height="92" fill="#A86B34" '+st+'/><rect x="162" y="82" width="12" height="92" fill="#A86B34" '+st+'/>'+
      '<rect x="100" y="82" width="62" height="40" fill="#E1A86A" '+st+'/><path d="M118 102h26" stroke="'+O+'" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="M24 68h80" stroke="#E7B07A" stroke-width="4" stroke-linecap="round"/>',
    chair:'<rect x="56" y="20" width="88" height="58" rx="12" fill="#2467C9" '+st+'/><path d="M70 36h60" stroke="#8EC5F0" stroke-width="5" stroke-linecap="round"/>'+
      '<rect x="66" y="78" width="10" height="30" fill="#C9CED6" '+st+'/><rect x="124" y="78" width="10" height="30" fill="#C9CED6" '+st+'/>'+
      '<rect x="46" y="104" width="108" height="20" rx="8" fill="#2467C9" '+st+'/>'+
      '<path d="M60 124l-8 56M140 124l8 56M80 124l-3 50M120 124l3 50" stroke="'+O+'" stroke-width="9" stroke-linecap="round"/>'+
      '<path d="M60 124l-8 56M140 124l8 56M80 124l-3 50M120 124l3 50" stroke="#C9CED6" stroke-width="4" stroke-linecap="round"/>',
    bag:'<path d="M70 62c0-30 60-30 60 0" fill="none" stroke="'+O+'" stroke-width="13" stroke-linecap="round"/>'+
      '<path d="M70 62c0-30 60-30 60 0" fill="none" stroke="#24366E" stroke-width="6" stroke-linecap="round"/>'+
      '<path d="M34 72h132l-10 108a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9z" fill="#EF8A68" '+st+'/>'+
      '<path d="M34 72h132v18H34z" fill="#24366E" '+st+'/>'+
      '<rect x="78" y="116" width="44" height="38" rx="8" fill="#FDF1EA" '+st+'/><path d="M88 130h24" stroke="#EF8A68" stroke-width="5" stroke-linecap="round"/>',
    box:'<path d="M30 78h140v100H30z" fill="#2C4A85" '+st+'/><path d="M22 56h156v26H22z" fill="#16223F" '+st+'/>'+
      '<path d="M52 56h16v122H52z" fill="#EF8A68" '+st+'/>'+
      '<text x="120" y="160" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="86" fill="#FFC83D" stroke="'+O+'" stroke-width="4" paint-order="stroke">?</text>'+
      '<path d="M60 56c-26-30-46-10-30 0M60 56c26-30 46-10 30 0" fill="#EF8A68" '+st+'/>',
    ask:'<path d="M34 34h132a16 16 0 0 1 16 16v76a16 16 0 0 1-16 16H96l-38 32v-32H34a16 16 0 0 1-16-16V50a16 16 0 0 1 16-16z" fill="#fff" '+st+'/>'+
      '<text x="100" y="118" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="84" fill="#2C4A85">?</text>',
    check:'<circle cx="100" cy="100" r="76" fill="#29965C" '+st+'/><path d="M62 102l26 26 52-56" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    magnifier:'<path d="M126 126l46 46" stroke="'+O+'" stroke-width="26" stroke-linecap="round"/><path d="M126 126l46 46" stroke="#EF8A68" stroke-width="15" stroke-linecap="round"/>'+
      '<circle cx="86" cy="86" r="54" fill="#DFF0FF" '+st+' stroke-width="9"/><path d="M58 70a34 34 0 0 1 26-22" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>'
  };
  var WORDS={paint:'paint',paper:'paper',chalk:'chalk',yarn:'yarn',glue:'glue',tape:'tape',crayon:'crayon',marker:'marker',balloon:'balloon',pot:'paint',pen:'pen',pencil:'pencil',eraser:'eraser',ruler:'ruler',notebook:'notebook',desk:'desk',chair:'chair',bag:'bag',box:'box'};
  // Unit 2 (Art Class): art supplies, plus drawings that take a colour (CSObj.svg('crayon','', '#E53935')).
  function jar(x,y,c,w){w=w||46;return '<rect x="'+x+'" y="'+(y+10)+'" width="'+w+'" height="'+(w*1.1)+'" rx="10" fill="#FDF1EA" '+st+'/>'+
    '<rect x="'+(x+5)+'" y="'+(y+26)+'" width="'+(w-10)+'" height="'+(w*1.1-22)+'" rx="6" fill="'+c+'"/>'+
    '<rect x="'+(x-4)+'" y="'+y+'" width="'+(w+8)+'" height="16" rx="6" fill="'+c+'" '+st+'/>';}
  ART.paint='<g transform="rotate(-4 100 100)">'+jar(22,74,'#E53935',50)+jar(80,58,'#2467C9',50)+jar(136,80,'#FFC83D',46)+
    '<g transform="rotate(28 120 60)"><rect x="112" y="8" width="12" height="74" rx="5" fill="#C98B4E" '+st+'/><path d="M110 80h16l-2 14q-6 12-12 0z" fill="#2467C9" '+st+'/></g></g>';
  ART.paper='<g transform="rotate(8 100 100)"><rect x="40" y="30" width="122" height="150" rx="6" fill="#EEF2F9" '+st+'/></g>'+
    '<g transform="rotate(-6 100 100)"><rect x="38" y="24" width="122" height="150" rx="6" fill="#fff" '+st+'/>'+
    '<path d="M60 60h78M60 84h78M60 108h56" stroke="#DDE5F3" stroke-width="5" stroke-linecap="round"/></g>';
  function stick(x,y,c,r){return '<g transform="rotate('+r+' '+x+' '+y+')"><rect x="'+(x-60)+'" y="'+(y-13)+'" width="120" height="26" rx="13" fill="'+c+'" '+st+'/>'+
    '<ellipse cx="'+(x+52)+'" cy="'+y+'" rx="7" ry="11" fill="#fff" opacity=".55"/></g>';}
  ART.chalk=stick(96,70,'#FFFFFF',-16)+stick(104,108,'#FD8AA6',-16)+stick(98,146,'#FFE58A',-16)+
    '<path d="M150 178q12-4 24 0" stroke="#C9CED6" stroke-width="6" stroke-linecap="round" fill="none"/>';
  ART.yarn='<path d="M150 150q30 10 26 30t-30 12" fill="none" stroke="#E5533A" stroke-width="7" stroke-linecap="round"/>'+
    '<circle cx="96" cy="100" r="66" fill="#EF6A4E" '+st+'/>'+
    '<path d="M44 74q52 10 92-30M36 104q64 8 116-38M44 138q60 0 112-56M66 160q50-10 88-58" fill="none" stroke="#B83A22" stroke-width="5" stroke-linecap="round"/>'+
    '<path d="M60 52q20 50 8 108M92 36q24 60 4 128" fill="none" stroke="#FF9C85" stroke-width="5" stroke-linecap="round"/>';
  ART.glue='<g transform="rotate(10 100 100)"><path d="M86 18l14-8 14 8v26H86z" fill="#FF8C1A" '+st+'/><rect x="78" y="42" width="44" height="22" rx="6" fill="#FF8C1A" '+st+'/>'+
    '<rect x="56" y="62" width="88" height="124" rx="18" fill="#fff" '+st+'/><rect x="56" y="96" width="88" height="52" fill="#2467C9" '+st+'/>'+
    '<path d="M76 122h48" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>';
  ART.tape='<path d="M92 166h96v-30H92z" fill="#F2C14E" '+st+'/><path d="M176 136l12 6-12 6 12 6-12 6 12 6" fill="none" stroke="'+O+'" stroke-width="4" stroke-linejoin="round"/>'+
    '<circle cx="92" cy="100" r="70" fill="#F2C14E" '+st+'/><circle cx="92" cy="100" r="60" fill="none" stroke="#D9A21E" stroke-width="5"/>'+
    '<circle cx="92" cy="100" r="30" fill="#FFF8F1" '+st+'/><path d="M50 58a58 58 0 0 1 36-18" stroke="#FFE7A3" stroke-width="8" fill="none" stroke-linecap="round"/>';
  ART.brush='<g transform="rotate(-38 100 100)"><rect x="24" y="90" width="108" height="20" rx="9" fill="#C98B4E" '+st+'/><rect x="128" y="86" width="24" height="28" fill="#C9CED6" '+st+'/>'+
    '<path d="M150 86q34 4 38 14q-4 10-38 14z" fill="#2467C9" '+st+'/></g>';
  var TINT={
    pot:function(c){return jar(48,40,c,104);},
    crayon:function(c){return '<g transform="rotate(-32 100 100)"><rect x="22" y="80" width="132" height="40" rx="8" fill="'+c+'" '+st+'/>'+
      '<rect x="50" y="80" width="76" height="40" fill="#FDF1EA" '+st+'/><path d="M60 92h56M60 108h56" stroke="'+c+'" stroke-width="5"/>'+
      '<path d="M154 84l34 16-34 16z" fill="'+c+'" '+st+'/></g>';},
    pencil:function(c){return '<g transform="rotate(-32 100 100)"><rect x="14" y="86" width="22" height="28" rx="8" fill="#FD8AA6" '+st+'/>'+
      '<rect x="32" y="85" width="16" height="30" fill="#C9CED6" '+st+'/><rect x="46" y="85" width="102" height="30" fill="'+c+'" '+st+'/>'+
      '<path d="M148 85l36 15-36 15z" fill="#F4C99A" '+st+'/><path d="M172 95l12 5-12 5z" fill="'+c+'"/></g>';},
    marker:function(c){return '<g transform="rotate(-32 100 100)"><rect x="34" y="78" width="110" height="44" rx="12" fill="'+c+'" '+st+'/>'+
      '<rect x="60" y="90" width="56" height="20" rx="5" fill="#fff" '+st+'/><path d="M144 86h22l18 14-18 14h-22z" fill="'+c+'" '+st+'/>'+
      '<rect x="14" y="80" width="26" height="40" rx="10" fill="'+c+'" '+st+'/></g>';},
    bag:function(c){return '<path d="M70 62c0-30 60-30 60 0" fill="none" stroke="'+O+'" stroke-width="13" stroke-linecap="round"/>'+
      '<path d="M70 62c0-30 60-30 60 0" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/>'+
      '<path d="M34 72h132l-10 108a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9z" fill="'+c+'" '+st+'/>'+
      '<rect x="74" y="112" width="52" height="40" rx="8" fill="'+c+'" '+st+'/><path d="M34 72h132" '+st+'/>';},
    balloon:function(c){return '<path d="M100 150q-14 20 6 30t-4 18" fill="none" stroke="'+O+'" stroke-width="4" stroke-linecap="round"/>'+
      '<ellipse cx="100" cy="80" rx="56" ry="66" fill="'+c+'" '+st+'/><path d="M92 146h16l-8 8z" fill="'+c+'" '+st+'/>'+
      '<path d="M72 50q10-16 26-18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>';},
    blob:function(c){return '<path d="M100 22c22 0 30 22 48 26s34 26 22 46 4 40-16 54-34 30-56 26-42 6-58-14-24-38-10-58 6-46 26-58 22-22 44-22z" fill="'+c+'" '+st+'/>'+
      '<path d="M70 62q10-12 24-14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".45"/>';},
    sheet:function(c){return '<g transform="rotate(-6 100 100)"><rect x="40" y="24" width="120" height="152" rx="6" fill="'+(c||'#fff')+'" '+st+'/></g>';}
  };

  // Unit 3 (Birthday Party): toys. Colour toys: CSObj.svg('ball','','#2467C9') (ball, car, kite, marble, puzzle, card, block).
  ART.doll='<path d="M66 60q-8 40 6 60M134 60q8 40-6 60" stroke="#B83A22" stroke-width="16" stroke-linecap="round" fill="none"/>'+
    '<path d="M74 112h52l22 64H52z" fill="#2467C9" '+st+'/><path d="M60 158h80" stroke="#8EC5F0" stroke-width="5" stroke-linecap="round"/>'+
    '<path d="M78 124l-26 22M122 124l26 22" stroke="'+O+'" stroke-width="14" stroke-linecap="round"/><path d="M78 124l-26 22M122 124l26 22" stroke="#F4C99A" stroke-width="7" stroke-linecap="round"/>'+
    '<path d="M86 176v16M114 176v16" stroke="'+O+'" stroke-width="13" stroke-linecap="round"/><path d="M86 176v14M114 176v14" stroke="#F4C99A" stroke-width="6" stroke-linecap="round"/>'+
    '<circle cx="100" cy="72" r="38" fill="#F4C99A" '+st+'/><path d="M62 66q4-34 38-36q34 2 38 36q-16-14-38-16q-22 2-38 16z" fill="#E5533A" '+st+'/>'+
    '<circle cx="86" cy="76" r="5" fill="'+O+'"/><circle cx="114" cy="76" r="5" fill="'+O+'"/><path d="M88 92q12 9 24 0" stroke="'+O+'" stroke-width="4" fill="none" stroke-linecap="round"/>'+
    '<circle cx="76" cy="88" r="6" fill="#FD8AA6" opacity=".7"/><circle cx="124" cy="88" r="6" fill="#FD8AA6" opacity=".7"/>';
  ART.game='<rect x="22" y="44" width="156" height="124" rx="10" fill="#2C4A85" '+st+'/>'+
    '<rect x="36" y="58" width="128" height="96" rx="6" fill="#FDF1EA" '+st+'/>'+
    '<path d="M36 90h128M36 122h128M68 58v96M100 58v96M132 58v96" stroke="'+O+'" stroke-width="3"/>'+
    '<rect x="37" y="59" width="30" height="30" fill="#EF8A68"/><rect x="101" y="59" width="30" height="30" fill="#EF8A68"/><rect x="69" y="91" width="30" height="30" fill="#EF8A68"/><rect x="133" y="91" width="30" height="30" fill="#EF8A68"/><rect x="37" y="123" width="30" height="30" fill="#EF8A68"/><rect x="101" y="123" width="30" height="30" fill="#EF8A68"/>'+
    '<g transform="rotate(14 150 150)"><rect x="128" y="128" width="46" height="46" rx="10" fill="#fff" '+st+'/><circle cx="141" cy="141" r="5" fill="'+O+'"/><circle cx="161" cy="161" r="5" fill="'+O+'"/><circle cx="151" cy="151" r="5" fill="'+O+'"/></g>'+
    '<circle cx="84" cy="74" r="10" fill="#FFC83D" '+st+'/>';
  ART.token='<circle cx="100" cy="100" r="78" fill="#FFC83D" '+st+'/><circle cx="100" cy="100" r="60" fill="none" stroke="#E0A400" stroke-width="6"/>'+
    '<path d="M100 52l14 30 32 4-24 22 6 32-28-16-28 16 6-32-24-22 32-4z" fill="#fff" '+st+'/>';
  ART.toybox='<path d="M26 86h148v92H26z" fill="#EF8A68" '+st+'/><path d="M26 86h148v20H26z" fill="#D9694A" '+st+'/>'+
    '<path d="M26 86l-6-56h160l-6 56" fill="#FFC83D" '+st+'/><path d="M86 120h28v22H86z" fill="#FFC83D" '+st+'/>'+
    '<circle cx="62" cy="146" r="10" fill="#FDF1EA" '+st+'/><path d="M134 140l8 14h-16z" fill="#FDF1EA" '+st+'/>';
  ART.basket='<path d="M40 70c0-50 120-50 120 0" fill="none" stroke="'+O+'" stroke-width="13" stroke-linecap="round"/><path d="M40 70c0-50 120-50 120 0" fill="none" stroke="#C98B4E" stroke-width="6" stroke-linecap="round"/>'+
    '<path d="M22 76h156l-18 100H40z" fill="#E1A86A" '+st+'/><path d="M30 106h140M36 138h128M70 76l6 100M100 76v100M130 76l-6 100" stroke="#A86B34" stroke-width="5"/>'+
    '<path d="M22 76h156v18H22z" fill="#C98B4E" '+st+'/>';
  Object.assign(TINT,{
    ball:function(c){return '<circle cx="100" cy="100" r="76" fill="'+c+'" '+st+'/><path d="M28 84q72 36 144 0M28 116q72 36 144 0" fill="none" stroke="#fff" stroke-width="14"/><path d="M28 84q72 36 144 0M28 116q72 36 144 0" fill="none" stroke="'+O+'" stroke-width="3" opacity=".35"/>'+
      '<circle cx="100" cy="100" r="76" fill="none" '+st+'/><path d="M58 52q14-14 32-18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>';},
    car:function(c){return '<path d="M20 128v-26q0-10 12-12l26-4 22-30q6-6 16-6h44q10 0 16 8l20 28 10 2q12 2 12 14v26z" fill="'+c+'" '+st+'/>'+
      '<path d="M66 86l18-24h22v24zM116 62h18q6 0 10 6l12 18h-40z" fill="#BFE2FF" '+st+'/><path d="M24 108h12M164 108h12" stroke="#FFC83D" stroke-width="8" stroke-linecap="round"/>'+
      '<circle cx="58" cy="130" r="22" fill="#3A3A3A" '+st+'/><circle cx="58" cy="130" r="8" fill="#C9CED6"/><circle cx="144" cy="130" r="22" fill="#3A3A3A" '+st+'/><circle cx="144" cy="130" r="8" fill="#C9CED6"/>';},
    kite:function(c){return '<path d="M100 120q-10 22 6 34t-6 34" fill="none" stroke="'+O+'" stroke-width="4" stroke-linecap="round"/><path d="M96 146l-14-6v14zM110 146l14-6v14zM96 176l-14-6v14zM110 176l14-6v14z" fill="#FFC83D" stroke="'+O+'" stroke-width="3" stroke-linejoin="round"/>'+
      '<path d="M100 10l56 56-56 60-56-60z" fill="'+c+'" '+st+'/><path d="M100 10v116M44 66h112" stroke="'+O+'" stroke-width="4"/><path d="M100 10l56 56H100z" fill="#fff" opacity=".35"/><path d="M100 66v60l-56-60z" fill="#fff" opacity=".2"/>';},
    marble:function(c){return '<circle cx="100" cy="100" r="66" fill="'+c+'" '+st+'/><path d="M58 112q30-40 66-8t30-24" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/>'+
      '<circle cx="76" cy="72" r="14" fill="#fff" opacity=".8"/>';},
    puzzle:function(c){return '<g transform="translate(10 8) scale(.9)"><path d="M40 60h36q-10-30 24-30t24 30h36v36q30-10 30 24t-30 24v36H124q10 26-24 26t-24-26H40v-36q-26 8-26-24t26-24z" fill="'+c+'" '+st+'/><path d="M56 76q20-8 40-4" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".5"/></g>';},
    card:function(c){return '<g transform="rotate(-8 100 100)"><rect x="46" y="22" width="108" height="156" rx="14" fill="#fff" '+st+'/><rect x="58" y="34" width="84" height="132" rx="8" fill="'+c+'" '+st+'/>'+
      '<path d="M100 64l11 22 24 3-18 17 5 24-22-12-22 12 5-24-18-17 24-3z" fill="#fff" stroke="'+O+'" stroke-width="4" stroke-linejoin="round"/></g>';},
    block:function(c){return '<rect x="34" y="34" width="132" height="132" rx="12" fill="'+c+'" '+st+'/><rect x="52" y="52" width="96" height="96" rx="8" fill="#fff" opacity=".25"/>';}
  });
  var DEF={ball:'#E53935',car:'#2467C9',kite:'#E53935',marble:'#2467C9',puzzle:'#29965C',card:'#EF8A68',block:'#E53935'};
  ['doll','ball','car','kite','game','marble','puzzle','card','token','toybox','basket','block'].forEach(function(k){WORDS[k]=k;});
  // Unit 4 (Home): family portraits, foods, table things. CSObj.svg('grandmother'), CSObj.svg('pizza'), CSObj.home() backdrop.
  // People are simple original drawings (not the Cleverspeak characters). Head and shoulders, 200 x 200.
  function person(o){
    var sk=o.skin||'#E8A86E',hr=o.hair,sh=o.shirt,s='';
    // back hair (long styles)
    if(o.long)s+='<path d="M48 96q-8 62 12 82h80q20-20 12-82z" fill="'+hr+'" '+st+'/>';
    if(o.bun)s+='<circle cx="100" cy="34" r="20" fill="'+hr+'" '+st+'/>';
    if(o.pig)s+='<circle cx="44" cy="110" r="16" fill="'+hr+'" '+st+'/><circle cx="156" cy="110" r="16" fill="'+hr+'" '+st+'/>';
    // shoulders and shirt
    s+='<path d="M26 200v-14q0-40 44-46h60q44 6 44 46v14z" fill="'+sh+'" '+st+'/>';
    s+='<path d="M84 140l16 18 16-18" fill="'+(o.collar||'#FDF1EA')+'" '+st+'/>';
    s+='<rect x="88" y="118" width="24" height="26" fill="'+sk+'" '+st+'/>';
    // head
    s+='<ellipse cx="100" cy="86" rx="'+(o.kid?40:42)+'" ry="'+(o.kid?44:48)+'" fill="'+sk+'" '+st+'/>';
    s+='<circle cx="58" cy="90" r="9" fill="'+sk+'" '+st+'/><circle cx="142" cy="90" r="9" fill="'+sk+'" '+st+'/>';
    // front hair
    if(o.curls){[[62,84,15],[60,64,15],[70,46,15],[86,36,15],[104,33,15],[121,38,15],[134,50,15],[140,68,15],[140,88,15],[84,52,10],[100,48,10],[116,52,10]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="'+hr+'" stroke="'+O+'" stroke-width="4"/>';});}
    else if(o.bald){s+='<path d="M64 92q-10-6-6-26M136 92q10-6 6-26" stroke="'+hr+'" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M64 92q-10-6-6-26M136 92q10-6 6-26" stroke="'+O+'" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/><path d="M80 52q20-10 40 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>';}
    else s+='<path d="'+o.top+'" fill="'+hr+'" '+st+'/>';
    // face
    var ey=o.kid?90:88;
    s+='<circle cx="84" cy="'+ey+'" r="5.5" fill="'+O+'"/><circle cx="116" cy="'+ey+'" r="5.5" fill="'+O+'"/>';
    s+='<circle cx="86" cy="'+(ey-2)+'" r="1.8" fill="#fff"/><circle cx="118" cy="'+(ey-2)+'" r="1.8" fill="#fff"/>';
    s+='<path d="M76 '+(ey-13)+'q8-5 16 0M108 '+(ey-13)+'q8-5 16 0" stroke="'+(o.brow||O)+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s+='<path d="M98 '+(ey+6)+'q3 8-3 10" stroke="#B7703F" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    s+='<path d="M86 '+(ey+22)+'q14 13 28 0" stroke="'+O+'" stroke-width="4.5" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>';
    s+='<circle cx="72" cy="'+(ey+16)+'" r="7" fill="#F28C8C" opacity=".45"/><circle cx="128" cy="'+(ey+16)+'" r="7" fill="#F28C8C" opacity=".45"/>';
    if(o.lines)s+='<path d="M66 '+(ey+2)+'l-6 -3M66 '+(ey+8)+'l-7 0M134 '+(ey+2)+'l6 -3M134 '+(ey+8)+'l7 0" stroke="#B7703F" stroke-width="2.5" stroke-linecap="round"/>';
    if(o.glasses)s+='<circle cx="84" cy="'+ey+'" r="14" fill="#fff" fill-opacity=".25" stroke="'+o.glasses+'" stroke-width="5"/><circle cx="116" cy="'+ey+'" r="14" fill="#fff" fill-opacity=".25" stroke="'+o.glasses+'" stroke-width="5"/><path d="M98 '+ey+'h4" stroke="'+o.glasses+'" stroke-width="5"/>';
    if(o.beard)s+='<path d="M62 100q4 42 38 42t38-42q-10 18-38 18t-38-18z" fill="'+o.beard+'" '+st+'/><path d="M86 '+(ey+22)+'q14 10 28 0" stroke="'+O+'" stroke-width="4.5" fill="#fff" stroke-linecap="round"/>';
    if(o.mustache)s+='<path d="M86 '+(ey+16)+'q7-6 14-1q7-5 14 1q-3 5-14 3q-11 2-14-3z" fill="'+o.mustache+'" stroke="'+O+'" stroke-width="3" stroke-linejoin="round"/>';
    if(o.ear)s+='<circle cx="58" cy="104" r="5" fill="'+o.ear+'" stroke="'+O+'" stroke-width="3"/><circle cx="142" cy="104" r="5" fill="'+o.ear+'" stroke="'+O+'" stroke-width="3"/>';
    if(o.bow)s+='<path d="M120 40l26-14v28zM120 40l-2 0" fill="'+o.bow+'" '+st+'/><circle cx="120" cy="40" r="7" fill="'+o.bow+'" '+st+'/>';
    if(o.necklace)s+='<path d="M76 146q24 22 48 0" stroke="'+o.necklace+'" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>';
    return s;
  }
  var FAMILY={
    mother:{hair:'#3B2418',shirt:'#2EA44F',collar:'#2EA44F',long:1,top:'M58 84q-4-50 42-52q46 2 42 52q-14-28-42-28q-14 12-42 28z',ear:'#FFC83D'},
    father:{hair:'#2A1A12',shirt:'#2467C9',top:'M58 78q2-42 42-44q40 2 42 44q-10-18-30-20q-20 10-54 20z',beard:null},
    brother:{hair:'#2A1A12',shirt:'#EF8A68',kid:1,top:'M60 80q-2-44 40-46q42 2 40 46l-10-14-10 10-8-14-12 12-10-14-10 12-10-10z'},
    sister:{hair:'#3B2418',shirt:'#8E44AD',collar:'#E8CFEF',kid:1,pig:1,top:'M60 84q0-48 40-50q40 2 40 50q-20-26-40-24q-20-2-40 24z',bow:'#FFC83D'},
    grandmother:{hair:'#E3E5EA',shirt:'#FF8FB8',collar:'#FDF1EA',curls:1,brow:'#8C8C8C',lines:1,glasses:'#8B5A2B',top:'M60 80q-2-44 40-46q42 2 40 46q-12-20-40-20q-28 0-40 20z',necklace:'#fff'},
    grandfather:{hair:'#E3E5EA',shirt:'#2C8C99',collar:'#FDF1EA',sides:1,brow:'#8C8C8C',lines:1,glasses:'#3A3A3A',mustache:'#E3E5EA',top:'M62 70q4-30 38-32q34 2 38 32q-14-12-38-12q-24 0-38 12z',bald:1}
  };
  Object.keys(FAMILY).forEach(function(k){ART[k]=person(FAMILY[k]);WORDS[k]=k;});
  // Foods
  ART.juice='<path d="M58 40h84l-12 140q-1 10-12 10H82q-11 0-12-10z" fill="#EAF6FF" '+st+'/><path d="M64 78h72l-8 96q-1 8-10 8H82q-9 0-10-8z" fill="#FF9F1C"/>'+
    '<path d="M58 40h84l-12 140q-1 10-12 10H82q-11 0-12-10z" fill="none" '+st+'/><path d="M64 78h72" stroke="#E07B00" stroke-width="4"/>'+
    '<path d="M116 18l-10 4 4 130" stroke="'+O+'" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M116 18l-10 4 4 130" stroke="#FF6B8B" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<circle cx="146" cy="46" r="24" fill="#FFC83D" '+st+'/><circle cx="146" cy="46" r="15" fill="#FFE08A"/><path d="M146 32v28M132 46h28M136 36l20 20M156 36l-20 20" stroke="#E0A400" stroke-width="2.5"/>'+
    '<path d="M76 92v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>';
  ART.chicken='<path d="M150 150l22 14q12 4 8 16t-16 6l-6-10-10 4q-12 0-6-12l6-8z" fill="#FDF1EA" '+st+'/>'+
    '<path d="M60 40q60-20 96 30t-12 92q-42 20-86-14t2-108z" fill="#C8752E" '+st+'/>'+
    '<path d="M70 58q36-14 62 10" stroke="#E7A25A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M58 104q6 20 28 30" stroke="#A85A1E" stroke-width="5" fill="none" stroke-linecap="round"/>';
  ART.fish='<path d="M140 100l44-38q6 38 0 76z" fill="#5AB0E8" '+st+'/>'+
    '<path d="M18 100q36-60 96-56t40 56q-20 54-40 56t-96-56z" fill="#5AB0E8" '+st+'/>'+
    '<path d="M80 50q16 6 28-2l-4-14q-14-4-26 6z" fill="#2E86C1" '+st+'/>'+
    '<path d="M100 70q10 30 0 60M118 72q10 28 0 56" stroke="#2E86C1" stroke-width="5" fill="none" stroke-linecap="round"/>'+
    '<circle cx="54" cy="92" r="9" fill="#fff" stroke="'+O+'" stroke-width="4"/><circle cx="54" cy="92" r="4" fill="'+O+'"/><path d="M28 112q8 6 18 4" stroke="'+O+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  ART.icecream='<path d="M64 104l36 90 36-90z" fill="#E1A86A" '+st+'/><path d="M74 118l40 40M88 108l40 40M118 110l-38 50M130 122l-26 38" stroke="#A86B34" stroke-width="4"/>'+
    '<circle cx="76" cy="92" r="30" fill="#FFF3D6" '+st+'/><circle cx="124" cy="92" r="30" fill="#FF9FC0" '+st+'/><circle cx="100" cy="56" r="32" fill="#8B5A2B" '+st+'/>'+
    '<path d="M86 42q8-8 18-6" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/><circle cx="104" cy="22" r="11" fill="#E53935" '+st+'/><path d="M104 12q4-10 12-10" stroke="'+O+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  ART.cookie='<circle cx="100" cy="100" r="74" fill="#E1A86A" '+st+'/><circle cx="100" cy="100" r="60" fill="#EDBB7E"/>'+
    '<path d="M70 68l10 4-4 9-10-3zM118 60l11 3-2 10-11-2zM128 110l10 5-5 9-9-5zM84 120l10 2-2 11-10-3zM100 92l9 4-4 8-9-4zM62 104l9 3-3 9-9-3zM112 140l9 2-2 10-10-3z" fill="#5A3A22" stroke="#3B2418" stroke-width="2" stroke-linejoin="round"/>';
  ART.pizza='<path d="M100 186L28 44q72-34 144 0z" fill="#FFD36B" '+st+'/><path d="M28 44q72-34 144 0l-8 16q-64-28-128 0z" fill="#D9883E" '+st+'/>'+
    '<circle cx="84" cy="84" r="14" fill="#E53935" '+st+'/><circle cx="122" cy="80" r="13" fill="#E53935" '+st+'/><circle cx="102" cy="126" r="12" fill="#E53935" '+st+'/>'+
    '<path d="M64 108q6 6 12 0M128 112q6 6 12 0M96 60q6 6 12 0" stroke="#2EA44F" stroke-width="6" fill="none" stroke-linecap="round"/>';
  ART.rice='<path d="M22 100h156q-4 72-78 72T22 100z" fill="#2467C9" '+st+'/><path d="M40 128q60 20 120 0" stroke="#8EC5F0" stroke-width="6" fill="none" stroke-linecap="round"/>'+
    '<path d="M30 100q0-56 70-58t70 58z" fill="#fff" '+st+'/>'+
    '<path d="M60 76l8 3M82 62l8 2M110 60l8 3M134 74l7 4M72 90l8 2M100 80l8 2M124 92l8 2M90 96l7 2M148 92l6 3M52 94l7 1" stroke="#D5DCE6" stroke-width="5" stroke-linecap="round"/>'+
    '<rect x="70" y="164" width="60" height="14" rx="5" fill="#1B4F9A" '+st+'/>';
  ART.cake='<path d="M30 92l140-26v86H30z" fill="#FFF3D6" '+st+'/><path d="M30 118h140M30 140h140" stroke="#FF8FB8" stroke-width="10"/><path d="M30 92l140-26v86H30z" fill="none" '+st+'/>'+
    '<path d="M30 92l140-26 0 14q-10 14-20 4t-20 6-20-4-20 6-20-4-20 6-20-4z" fill="#FF8FB8" '+st+'/>'+
    '<circle cx="120" cy="64" r="13" fill="#E53935" '+st+'/><path d="M120 52q4-10 12-12" stroke="#2EA44F" stroke-width="5" fill="none" stroke-linecap="round"/>'+
    '<ellipse cx="100" cy="166" rx="86" ry="14" fill="#DDE5F3" '+st+'/>';
  ART.bread='<g transform="translate(16 14) scale(.84)"><path d="M26 120q-8-56 54-64q20-26 40-26q22 0 40 26q62 8 54 64v40q0 14-14 14H40q-14 0-14-14z" fill="#E1A86A" '+st+'/>'+
    '<path d="M34 118q66 18 132 0" stroke="#C8752E" stroke-width="6" fill="none" stroke-linecap="round"/>'+
    '<path d="M64 74l14 22M96 60l10 26M126 62l6 26M150 78l-2 20" stroke="#C8752E" stroke-width="7" stroke-linecap="round"/>'+
    '<path d="M44 140q50 14 112 0" stroke="#F3C891" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/></g>';
  ART.plate='<ellipse cx="100" cy="110" rx="90" ry="58" fill="#fff" '+st+'/><ellipse cx="100" cy="106" rx="60" ry="36" fill="#EEF2F9" stroke="#C9D2E3" stroke-width="4"/>';
  ART.cover='<ellipse cx="100" cy="164" rx="92" ry="16" fill="#fff" '+st+'/><path d="M16 160q0-110 84-110t84 110z" fill="#C9D2E3" '+st+'/>'+
    '<path d="M44 132q2-50 50-62" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/><rect x="88" y="34" width="24" height="18" rx="8" fill="#8C96A8" '+st+'/>';
  ART.picture='<rect x="16" y="22" width="168" height="156" rx="10" fill="#C98B4E" '+st+'/><rect x="32" y="38" width="136" height="124" rx="4" fill="#BFE2FF" '+st+'/>'+
    '<path d="M34 160v-26q26-26 50-10t44-6q20-14 38 4v38z" fill="#9ED36A" stroke="'+O+'" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="70" r="14" fill="#FFC83D"/>';
  ART.like='<circle cx="100" cy="100" r="86" fill="#29965C" '+st+'/><path d="M62 92h22l18-38q14-2 16 12l-4 24h30q14 2 12 16l-8 34q-4 12-16 12H62z" fill="#fff" '+st+'/><path d="M62 92v60" stroke="'+O+'" stroke-width="5"/>';
  ART.nolike='<circle cx="100" cy="100" r="86" fill="#7A8AA6" '+st+'/><g transform="rotate(180 100 102)"><path d="M62 92h22l18-38q14-2 16 12l-4 24h30q14 2 12 16l-8 34q-4 12-16 12H62z" fill="#fff" '+st+'/><path d="M62 92v60" stroke="'+O+'" stroke-width="5"/></g>';
  ART.give='<path d="M20 130q30-6 60 0l40-8q14 0 12 12l-34 10" fill="#F4C99A" '+st+'/><path d="M20 112h30v44H20z" fill="#2467C9" '+st+'/>'+
    '<circle cx="132" cy="80" r="36" fill="#E1A86A" '+st+'/><path d="M118 66l7 3-3 7-7-2zM140 72l7 3-3 7-7-2zM128 92l7 2-2 7-7-2z" fill="#5A3A22"/>'+
    '<path d="M152 120l20 0m-8-8l8 8-8 8" stroke="#EF8A68" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  ['juice','chicken','fish','cookie','pizza','rice','cake','bread','plate','cover','picture'].forEach(function(k){WORDS[k]=k;});
  WORDS.icecream='ice cream';
  // Home backdrop: warm wall, window with curtains, family picture frames, a lamp, wooden floor. No words.
  function home(){
    var planks='';for(var i=0;i<9;i++){planks+='<path d="M0 '+(600+i*26)+'H1600" stroke="#C98B4E" stroke-width="3" opacity=".6"/>';}
    for(var j=0;j<12;j++){var y=600+(j%8)*26;planks+='<path d="M'+(70+j*137)+' '+y+'v26" stroke="#C98B4E" stroke-width="3" opacity=".6"/>';}
    var dots='';for(var a=0;a<16;a++)for(var b=0;b<6;b++)dots+='<circle cx="'+(50+a*100+(b%2)*50)+'" cy="'+(50+b*100)+'" r="6" fill="#F7D9C4"/>';
    return '<svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">'+
      '<rect width="1600" height="600" fill="#FFF2E6"/>'+dots+
      '<rect y="580" width="1600" height="22" fill="#A86B34" stroke="'+O+'" stroke-width="4"/>'+
      '<rect y="600" width="1600" height="216" fill="#E1A86A"/>'+planks+
      '<rect x="1160" y="60" width="320" height="250" rx="10" fill="#BFE2FF" stroke="'+O+'" stroke-width="6"/>'+
      '<path d="M1320 60v250M1160 185h320" stroke="#FDF1EA" stroke-width="12"/><path d="M1320 60v250M1160 185h320" stroke="'+O+'" stroke-width="3" opacity=".5"/>'+
      '<circle cx="1230" cy="110" r="22" fill="#FFC83D"/><path d="M1380 140q20-18 40 0q18-4 24 10h-76q0-10 12-10z" fill="#fff"/>'+
      '<path d="M1140 46h360" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/>'+
      '<path d="M1144 52h60q-6 130 18 270h-78z" fill="#FF8FB8" stroke="'+O+'" stroke-width="5" stroke-linejoin="round"/><path d="M1496 52h-60q6 130-18 270h78z" fill="#FF8FB8" stroke="'+O+'" stroke-width="5" stroke-linejoin="round"/>'+
      '<g transform="translate(110 90)"><rect width="150" height="120" rx="8" fill="#C98B4E" stroke="'+O+'" stroke-width="5"/><rect x="14" y="14" width="122" height="92" rx="4" fill="#FFE8B0" stroke="'+O+'" stroke-width="3"/>'+
      '<circle cx="52" cy="54" r="14" fill="#E8A86E" stroke="'+O+'" stroke-width="3"/><path d="M34 104q0-30 18-30t18 30z" fill="#2EA44F" stroke="'+O+'" stroke-width="3"/><circle cx="96" cy="58" r="12" fill="#E8A86E" stroke="'+O+'" stroke-width="3"/><path d="M80 104q0-26 16-26t16 26z" fill="#2467C9" stroke="'+O+'" stroke-width="3"/></g>'+
      '<g transform="translate(300 150)"><rect width="100" height="80" rx="8" fill="#8EC5F0" stroke="'+O+'" stroke-width="5"/><path d="M12 70l26-30 20 18 14-10 18 22z" fill="#9ED36A" stroke="'+O+'" stroke-width="3" stroke-linejoin="round"/><circle cx="72" cy="26" r="10" fill="#FFC83D"/></g>'+
      '<g transform="translate(70 330)"><path d="M40 0h70l22 70H18z" fill="#FFC83D" stroke="'+O+'" stroke-width="5" stroke-linejoin="round"/><rect x="68" y="70" width="14" height="170" fill="#8B5A2B" stroke="'+O+'" stroke-width="4"/><path d="M30 252q45-24 90 0z" fill="#8B5A2B" stroke="'+O+'" stroke-width="4"/></g>'+
      '</svg>';
  }
  function svg(k,extra,col){var a=(TINT[k]&&(col||!ART[k]))?TINT[k](col||DEF[k]||'#FFC83D'):(ART[k]||'');return '<svg viewBox="0 0 200 200" aria-hidden="true"'+(extra?' '+extra:'')+'>'+a+'</svg>';}
  function a(k){var w=WORDS[k]||k;return (/^[aeiou]/.test(w)?'an ':'a ')+w;}
  // Classroom backdrop: wall, green board, window, clock, wooden floor. No words anywhere.
  function room(){
    var planks='';for(var i=0;i<9;i++){planks+='<path d="M0 '+(600+i*26)+'H1600" stroke="#D3A46D" stroke-width="3"/>';}
    for(var j=0;j<12;j++){var y=600+(j%8)*26;planks+='<path d="M'+(70+j*137)+' '+y+'v26" stroke="#D3A46D" stroke-width="3"/>';}
    return '<svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">'+
      '<rect width="1600" height="600" fill="#FDF1EA"/><rect y="0" width="1600" height="600" fill="url(#wallg)"/>'+
      '<defs><linearGradient id="wallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8F1"/><stop offset="1" stop-color="#F6E3D2"/></linearGradient></defs>'+
      '<rect y="580" width="1600" height="22" fill="#C98B4E" stroke="'+O+'" stroke-width="4"/>'+
      '<rect y="600" width="1600" height="216" fill="#E8C08A"/>'+planks+
      '<rect x="470" y="40" width="620" height="300" rx="14" fill="#C98B4E" stroke="'+O+'" stroke-width="6"/>'+
      '<rect x="488" y="58" width="584" height="264" rx="6" fill="#2F6B4F" stroke="'+O+'" stroke-width="4"/>'+
      '<path d="M520 110q40-30 80 0t80 0M900 250q30-20 60 0" stroke="#CFE8D8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>'+
      '<path d="M1010 280l8-16 8 16-16-10h16z" fill="#FFC83D" opacity=".8"/>'+
      '<rect x="480" y="338" width="600" height="16" rx="6" fill="#A86B34" stroke="'+O+'" stroke-width="4"/>'+
      '<rect x="1180" y="60" width="300" height="230" rx="10" fill="#BFE2FF" stroke="'+O+'" stroke-width="6"/>'+
      '<path d="M1330 60v230M1180 175h300" stroke="#FDF1EA" stroke-width="12"/><path d="M1330 60v230M1180 175h300" stroke="'+O+'" stroke-width="3" opacity=".5"/>'+
      '<circle cx="1240" cy="110" r="22" fill="#FFC83D"/><path d="M1380 130q20-18 40 0q18-4 24 10h-76q0-10 12-10z" fill="#fff"/>'+
      '<rect x="1166" y="286" width="328" height="16" rx="6" fill="#C98B4E" stroke="'+O+'" stroke-width="4"/>'+
      '<circle cx="300" cy="120" r="50" fill="#fff" stroke="'+O+'" stroke-width="6"/><path d="M300 120V88M300 120h22" stroke="'+O+'" stroke-width="6" stroke-linecap="round"/>'+
      '<circle cx="300" cy="120" r="6" fill="#EF8A68"/>'+
      '<g transform="translate(120 230)"><rect width="110" height="80" rx="6" fill="#fff" stroke="'+O+'" stroke-width="4"/><circle cx="36" cy="34" r="16" fill="#FFC83D"/><path d="M10 70l30-26 22 18 18-12 24 20z" fill="#9ED36A" stroke="'+O+'" stroke-width="3" stroke-linejoin="round"/></g>'+
      '</svg>';
  }
  window.CSObj={svg:svg,a:a,word:function(k){return WORDS[k]||k;},room:room,home:home,keys:Object.keys(WORDS)};
})();
