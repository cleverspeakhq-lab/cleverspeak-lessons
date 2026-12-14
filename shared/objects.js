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
  window.CSObj={svg:svg,a:a,word:function(k){return WORDS[k]||k;},room:room,keys:Object.keys(WORDS)};
})();
