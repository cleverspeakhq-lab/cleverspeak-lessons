/* Cleverspeak classroom objects (shared by every lesson).
   Simple original drawings in the house style: flat colours, #1A1A1A outline, rounded shapes.
   Use: CSObj.svg('pencil') returns an <svg> string (200 x 200 view box). CSObj.room() returns the classroom backdrop
   (1600 x 816, sits under the 84 px top bar). CSObj.word(k) = "pencil", CSObj.a(k) = "a pencil" / "an eraser".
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
  var WORDS={pen:'pen',pencil:'pencil',eraser:'eraser',ruler:'ruler',notebook:'notebook',desk:'desk',chair:'chair',bag:'bag',box:'box'};
  function svg(k,extra){return '<svg viewBox="0 0 200 200" aria-hidden="true"'+(extra?' '+extra:'')+'>'+(ART[k]||'')+'</svg>';}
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
