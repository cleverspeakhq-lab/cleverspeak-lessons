/* Cleverspeak grammar help for teachers (Marc 2026-12-28): one "Grammar" button in the teacher panel.
   It opens a box that checks a sentence, plus short help pages. No AI, no account, no cost: the checker (Harper,
   shared/harper/, Apache-2.0) runs on the teacher's own computer, so nothing the teacher types is sent anywhere.
   Harper is only downloaded when a teacher opens Grammar. Our own word lists below catch what Harper misses
   (articles, plurals, countable and uncountable nouns). Tests: node tools/check_grammar.js
   Teacher panel: CSGrammar.button(), CSGrammar.panel(slide), CSGrammar.isOpen(slide), CSGrammar.bind(host).
   Keep this file ES2017 (older Safari). */
(function(){
  /* =================== OUR OWN WORD LISTS =================== */
  var j=function(a){return a.join('|');},ws=function(s){return s.split(' ');};
  /* things we can't count */
  var UN=ws('water rice bread milk juice money homework advice information furniture equipment news luggage baggage music weather traffic work time hair fruit food sugar salt soup meat butter cheese help fun jewelry knowledge clothing air sand snow rain');
  /* never with a/an ("a time", "a fruit" and "a soup" can be right, so they are not here) */
  var NOA=ws('water rice bread milk money homework advice information furniture equipment news luggage baggage music weather traffic sugar salt butter jewelry clothing');
  /* wrong plurals of things we can't count */
  var UNS={rices:'rice',breads:'bread',milks:'milk',moneys:'money',homeworks:'homework',advices:'advice',informations:'information',furnitures:'furniture',equipments:'equipment',luggages:'luggage',baggages:'baggage',musics:'music',traffics:'traffic',jewelries:'jewelry',clothings:'clothing'};
  var IRR={child:'children',man:'men',woman:'women',person:'people',tooth:'teeth',foot:'feet',mouse:'mice',goose:'geese',leaf:'leaves',knife:'knives',wife:'wives',half:'halves',shelf:'shelves',sheep:'sheep',fish:'fish'};
  var BADPL={childs:'children',childrens:'children',mans:'men',womans:'women',tooths:'teeth',teeths:'teeth',foots:'feet',feets:'feet',mouses:'mice',gooses:'geese',leafs:'leaves',knifes:'knives',wifes:'wives',shelfs:'shelves',sheeps:'sheep',peoples:'people',deers:'deer',babys:'babies',citys:'cities',partys:'parties',storys:'stories',ladys:'ladies',familys:'families',watchs:'watches',boxs:'boxes',buss:'buses'};
  var NOUN=ws('cat dog bird book student apple friend teacher pen pencil crayon eraser ruler car toy ball egg banana orange boy girl brother sister cousin bag backpack chair desk table door window house room day week month year hour minute class lesson picture photo word sentence question answer flower tree game shoe sock hat cup glass box watch bus train bike plane candy cookie sandwich cake baby family city country party story puppy lady doctor nurse animal elephant monkey lion bear rabbit zebra giraffe duck cow horse pig kite doll robot puzzle balloon present shirt dress jacket spoon fork plate bottle bowl park school store shop movie song color number letter page finger hand eye ear arm leg');
  var plOf=function(w){return IRR[w]||(/(s|x|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s');};
  var SING=NOUN.concat(Object.keys(IRR).filter(function(w){return IRR[w]!==w;}));
  var PL=SING.map(plOf);
  var JOBS=ws('teacher doctor nurse student engineer lawyer dentist driver farmer singer dancer cook chef baker waiter waitress pilot vet artist actor writer firefighter scientist manager');
  var PAST={go:'went',goes:'went',eat:'ate',eats:'ate',see:'saw',sees:'saw',buy:'bought',buys:'bought',have:'had',has:'had',come:'came',comes:'came',drink:'drank',drinks:'drank',make:'made',makes:'made',take:'took',takes:'took',write:'wrote',writes:'wrote',give:'gave',gives:'gave',get:'got',gets:'got',run:'ran',runs:'ran',sing:'sang',sings:'sang',is:'was',are:'were',am:'was',teach:'taught',teaches:'taught',sleep:'slept',sleeps:'slept',play:'played',plays:'played',watch:'watched',watches:'watched',cook:'cooked',cooks:'cooked',visit:'visited',visits:'visited',study:'studied',studies:'studied',speak:'spoke',speaks:'spoke',meet:'met',meets:'met',find:'found',finds:'found'};
  var AN=function(w){return /^[aeiou]/i.test(w)?'an':'a';};
  /* the noun ends here: end of the sentence, a comma, or a small word. ("a homework helper" and "two book bags" are right.) */
  var END="(?=\\s*(?:$|[.,!?;:)])|\\s(?:for|from|in|on|at|to|today|yesterday|tomorrow|now|here|there|about|and|or|but|please|with|every|because|is|are|was|were|am|do|does|did|have|has|had|can|will|that|who|i|you|he|she|it|we|they|like|likes|go|goes|play|plays|eat|eats|run|runs|need|want|than|of|near|under|too|left)\\b)";
  var ADJ='(?:(?:good|bad|great|new|old|big|small|little|nice|loud|important|beautiful|interesting|useful|lovely) )';
  var RULES=[];
  /* f(match) returns [new text, reason] or null */
  function rule(re,f){RULES.push([new RegExp(re,'gi'),f]);}
  var cant=function(w){return "We can't count “"+w.toLowerCase()+"”.";};
  rule('\\b(?:too )?many ('+j(Object.keys(UNS))+')\\b',function(m){var w=UNS[m[1].toLowerCase()];return [/^too/i.test(m[0])?'too much '+w:/how many/i.test(m.input)?'much '+w:'a lot of '+w,cant(w)];});
  rule('\\b(an?|two|three|four|five|six|these|those) ('+ADJ+'?)('+j(Object.keys(UNS))+')\\b',function(m){var w=UNS[m[3].toLowerCase()];return ['some '+m[2]+w,cant(w)];});
  rule('\\b('+j(Object.keys(UNS))+')\\b',function(m){var w=UNS[m[1].toLowerCase()];return [w,cant(w)+' No s.'];});
  rule('\\ban? ('+ADJ+'?)('+j(NOA)+')\\b'+END,function(m){return ['some '+m[1]+m[2],cant(m[2])];});
  rule('\\bmany ('+j(UN)+')\\b'+END,function(m){var b=m.input.slice(0,m.index);return [/\b(how|too|so) $/i.test(b)||/n't |\bnot /i.test(b)?'much '+m[1]:'a lot of '+m[1],cant(m[1])];});
  rule('\\bmuch ('+j(PL)+')\\b',function(m){return ['many '+m[1],'We can count '+m[1].toLowerCase()+', so use many.'];});
  rule('\\bless ('+j(PL)+')\\b',function(m){return ['fewer '+m[1],'We can count '+m[1].toLowerCase()+', so use fewer.'];});
  rule('\\b(a )?few ('+j(UN)+')\\b'+END,function(m){return [(m[1]||'')+'little '+m[2],cant(m[2])];});
  rule('\\b(two|three|four|five|six|seven|eight|nine|ten|many|these|those|several) ((?:(?:big|small|little|new|old|red|blue|green|yellow|black|white|baby|good|nice) )?)('+j(SING)+')\\b'+END,function(m){return [m[1]+' '+m[2]+plOf(m[3].toLowerCase()),'More than one: use the plural.'];});
  rule('\\bsome (child|person|man|woman|'+j(NOUN)+') are\\b',function(m){return ['some '+plOf(m[1].toLowerCase())+' are','More than one: use the plural.'];});
  rule('\\bone of (my|your|his|her|our|their|the) ('+j(SING)+')\\b'+END,function(m){return ['one of '+m[1]+' '+plOf(m[2].toLowerCase()),'“One of” needs a plural.'];});
  rule('\\b('+j(Object.keys(BADPL))+')\\b(?![\'’])',function(m){return [BADPL[m[1].toLowerCase()],'This is a special plural.'];});
  rule('\\b(there)(?:\'s|’s| is) (many|two|three|four|five|six|a lot of) (?=(?:'+j(PL)+'|'+j(SING)+'|'+j(Object.keys(BADPL))+')\\b)',function(m){return [m[1]+' are '+m[2]+' ','More than one, so use are.'];});
  rule('\\ban? ((?:'+ADJ+')?)('+j(PL)+')\\b'+END,function(m){return ['some '+m[1]+m[2],'A and an are only for one thing.'];});
  rule('\\b(is|am|are|he\'s|he’s|she\'s|she’s|i\'m|i’m|you\'re|you’re) ('+ADJ+'?)('+j(JOBS)+')\\b(?=\\s*(?:$|[.,!?])|\\s(?:in|at|and|but|from)\\b)',function(m){if(/\bthere $/i.test(m.input.slice(0,m.index)))return null;var x=m[2]+m[3];return [m[1]+' '+AN(x)+' '+x,'Jobs need a or an.'];});
  rule('\\b(?:an? )?((?:(?:long|short|black|brown|blonde|curly|straight) )+)hairs\\b',function(m){return [m[1]+'hair',cant('hair')];});
  rule('\\b(has|have|had) a ((?:(?:long|short|black|brown|blonde|curly|straight) )+)hair\\b(?=\\s*(?:$|[.,!?])|\\sand\\b)',function(m){return [m[1]+' '+m[2]+'hair',cant('hair')];});
  rule('\\bmuch ('+j(SING)+')\\b(?= (?:are|do|does|did|is|have|can)\\b|\\s*[.?!]|\\s*$)',function(m){return ['many '+plOf(m[1].toLowerCase()),'We can count '+plOf(m[1].toLowerCase())+', so use many.'];});
  rule('\\b(every|each) ('+j(PL)+')\\b',function(m){var w=SING[PL.indexOf(m[2].toLowerCase())];return [m[1]+' '+w,'After every and each, use one: '+w+'.'];});
  rule('\\b(every|each) ('+j(SING)+') are\\b',function(m){return [m[1]+' '+m[2]+' is','After every and each, use is.'];});
  rule('\\bthis ('+j(PL.filter(function(w){return w!=='fish'&&w!=='sheep';}))+')\\b'+END,function(m){return ['these '+m[1],'More than one, so use these.'];});
  rule('\\b(these|those) ('+j(PL)+') is\\b',function(m){return [m[1]+' '+m[2]+' are','More than one, so use are.'];});
  rule('\\ban? (scissors|pants|shorts|jeans|glasses)\\b(?! (?:case|shop|store|pocket))',function(m){return ['a pair of '+m[1],'Say “some” or “a pair of”.'];});
  rule('\\bmore (taller|bigger|smaller|older|younger|better|faster|slower|shorter|longer|happier|easier|harder|hotter|colder)\\b',function(m){return [m[1],'Use more or -er, not both.'];});
  rule('^(where|what|who|why|how|when) (you|he|she|it|they|we) (are|is)\\b(?=[^.!]*\\?$)',function(m){return [m[1]+' '+m[3].toLowerCase()+' '+m[2],'In a question, is and are come first.'];});
  rule("\\b(can|can't|can’t|will|won't|must|should) (sings|goes|eats|plays|runs|likes|swims|reads|writes|makes|has|comes|takes|speaks|dances|draws|jumps)\\b",function(m){var v=m[2].toLowerCase();return [m[1]+' '+(v==='goes'?'go':v==='has'?'have':v.replace(/s$/,'')),'After “'+m[1].toLowerCase()+'”, use the basic verb.'];});
  rule("\\b(does|did|doesn't|doesn’t|didn't|didn’t) ((?:i|you|he|she|it|we|they) )?(likes|goes|eats|plays|has|wants|needs|went|ate|saw|came|bought|liked|wanted|played)\\b",function(m){var v=m[3].toLowerCase(),b={goes:'go',has:'have',went:'go',ate:'eat',saw:'see',came:'come',bought:'buy',liked:'like',wanted:'want',played:'play'}[v]||v.replace(/s$/,'');return [m[1]+' '+(m[2]||'')+b,'After “'+m[1].toLowerCase()+'”, use the basic verb.'];});
  /* past time + present verb. Only when the sentence has no other past verb. */
  rule('\\b(i|you|he|she|it|we|they) ('+j(Object.keys(PAST))+')\\b',function(m){
    if(!/\b(yesterday|last (night|week|month|year)|(days?|weeks?|months?|years?) ago)\b/i.test(m.input))return null;
    if(/\b(was|were|did|didn['’]t|had|been|went|said|saw|ate|bought|came|made|took|got|gave|told|\w+ed)\b/i.test(m.input))return null;
    var v=m[2].toLowerCase();return [m[1]+' '+(v==='are'||(/^(you|we|they)$/i.test(m[1])&&v==='is')?'were':PAST[v]),'It already happened, so use the past.'];});

  function own(s){
    var out=[];
    RULES.forEach(function(r){var m;r[0].lastIndex=0;while((m=r[0].exec(s))){var x=r[1](m);
      if(x&&x[0].toLowerCase()!==m[0].toLowerCase()){var t=x[0];if(/^[A-Z]/.test(m[0]))t=t.charAt(0).toUpperCase()+t.slice(1);
        push(out,{a:m.index,b:m.index+m[0].length,from:m[0].trim(),to:t,why:x[1]});}
      if(m[0]==='')r[0].lastIndex++;}});
    return out;
  }
  function push(list,x){if(!list.some(function(y){return x.a<y.b&&y.a<x.b;}))list.push(x);}

  /* =================== HARPER (free checker) =================== */
  var BASE=(document.currentScript&&document.currentScript.src||'').replace(/grammar\.js.*$/,'')+'harper/';
  /* rules that marked right sentences in our own lessons, or are about style only */
  var OFF=['ItsPossessive','OkToOkay','MissingPreposition','CompoundNouns','OxfordComma','OutOfTheWindow','WereWhere','HowTo','Spaces','LongSentences'];
  var KINDS=['Spelling','Typo','Agreement','Grammar','Usage','WordChoice','Word Choice','Eggcorn','Malapropism','BoundaryError','Repetition','Capitalization'];
  var NAMES=['Isla','Alex','Leo','Zoe','MJ','Nell','June','Lucy','Mark','Jaypee','Cleverspeak'];
  var linter=null,ready=false;
  function load(){
    if(linter)return linter;
    linter=(async function(){
      var h=await import(BASE+'index.js'),b=await import(BASE+'slimBinary.js');
      var l=new h.WorkerLinter({binary:b.slimBinary,dialect:h.Dialect.American});
      await l.setup();
      var c=await l.getDefaultLintConfig();OFF.forEach(function(k){if(k in c)c[k]=false;});
      await l.setLintConfig(c);await l.importWords(NAMES);ready=true;return l;
    })();
    linter.catch(function(){linter=null;}); /* try again at the next check */
    return linter;
  }
  var BRIT=/^(colou?r|favou?rite|neighbou?r|behaviou?r|flavou?r|cent(re|er)|theat(re|er)|gr[ea]y|travell(ing|ed|er)|practis(e|ing|ed)|organis(e|ing|ed)|realis(e|ed))s?$/i;
  function whyOf(x,from,to){
    var k=x.lint_kind(),t=x.message();
    if(/spell|typo/i.test(k)){if(BRIT.test(from))return 'Our books use American spelling.';return /^[A-Z]/.test(from)?'Spelling. If it is a name, keep it.':'Spelling';}
    if(/indefinite article/i.test(t))return to.toLowerCase()==='an'?'Use an before a vowel sound.':'Use a before a consonant sound.';
    if(/capital/i.test(k))return 'Use a capital letter.';
    if(/mass noun/i.test(t))return "We can't count this word.";
    if(/base form/i.test(t))return 'Use the basic verb here.';
    if(/agree in grammatical number|agree with its subject/i.test(t)){
      if(/^(has|is|was|does|doesn't)$/i.test(to))return 'With he, she, it: '+to.toLowerCase()+'.';
      if(/s$/i.test(to))return 'With he, she, it: add s to the verb.';
      return 'The verb must match the person.';}
    if(/irregular/i.test(t))return 'This word is irregular.';
    return t.replace(/`/g,'').length<=70?t.replace(/`([^`]*)`/g,'“$1”'):'';
  }
  /* Harper counts characters, not UTF-16 units; the difference only matters after an emoji */
  async function viaHarper(l,s,names){
    var out=[],ls=await l.lint(s,{language:'plaintext'}),chars=Array.from(s);
    var at=function(n){return chars.slice(0,n).join('').length;};
    ls.forEach(function(x){
      if(KINDS.indexOf(x.lint_kind())<0&&!/indefinite article/i.test(x.message()))return;
      if(/agreement/i.test(x.lint_kind())&&/\b(he or she|she or he)\b/i.test(s))return;var sg=x.suggestions()[0];if(!sg)return;
      var sp=x.span(),a=at(sp.start),b=at(sp.end),from=s.slice(a,b),kd=sg.kind(),r=sg.get_replacement_text();
      if(names.indexOf(from.toLowerCase())>=0)return;
      if(/spell/i.test(x.lint_kind())&&/^[A-Z]/.test(from)&&/\w[ ,]+$/.test(s.slice(0,a)))return; /* a capital in the middle = a name */
      var to=kd===1?'':kd===2?from+r:r;
      if(to===from)return;
      push(out,{a:a,b:b,from:from.trim(),to:to,why:whyOf(x,from,to)});
    });
    return out;
  }
  function apply(s,list){list.slice().sort(function(p,q){return q.a-p.a;}).forEach(function(x){s=s.slice(0,x.a)+x.to+s.slice(x.b);});return s.replace(/ {2,}/g,' ').trim();}
  /* Returns {text, fixed, rows:[{from,to,why}]}. l = Harper, or null for our own lists only. */
  async function check(text,l,names){
    var s=text.replace(/\s+/g,' ').trim(),t=s,rows=[];
    for(var pass=0;pass<3;pass++){ /* one fix can show the next one */
      var list=own(t);
      if(l)(await viaHarper(l,t,names||[])).forEach(function(x){push(list,x);});
      if(!list.length)break;
      list.sort(function(p,q){return p.a-q.a;}).forEach(function(x){
        var old=rows.filter(function(r){return r.to.trim().toLowerCase()===x.from.toLowerCase();})[0];
        if(old){old.to=x.to;old.why=x.why;}else rows.push({from:x.from,to:x.to,why:x.why});});
      t=apply(t,list);
    }
    return {text:s,fixed:t,rows:rows.filter(function(r){return r.from!==r.to.trim();})};
  }

  /* =================== HELP PAGES =================== */
  function tbl(rows,cls){return '<table class="gr-t '+(cls||'half')+'">'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</table>';}
  function card(h,body){return '<div class="gr-card"><p class="gr-h">'+h+'</p>'+body+'</div>';}
  var sm=function(s){return '<small>'+s+'</small>';},K=function(s){return '<span class="k">'+s+'</span>';},H=function(s){return '<span class="hd">'+s+'</span>';};
  var TOPICS=[
    ['a, an, some',function(){return card('a, an, some',tbl([[K('a'),'One thing'+sm('a cat, a book, a teacher')],[K('an'),'One thing that starts with a vowel sound'+sm('an apple, an egg, an orange')],[K('some'),"More than one, or things we can't count"+sm('some apples, some rice')]],'key'))+
      card('Easy to mix up',tbl([['Listen to the sound, not the letter.'+sm('an hour, a university')],['Jobs need a or an.'+sm('She is a teacher.')],['Use any with “not” and in most questions.'+sm("I don't have any milk. Do you have any milk?")]]));}],
    ['One and more than one (plurals)',function(){return card('One and more than one',tbl([['Most words: add s','cat, cats'],['s, x, ch, sh: add es','box, boxes<br>bus, buses'],['Consonant + y: y&nbsp;to&nbsp;ies','baby, babies'+sm('but toy, toys')],['Some f words: f&nbsp;to&nbsp;ves','leaf, leaves']]))+
      card('Learn these',tbl([['child, children','person, people'],['man, men','woman, women'],['tooth, teeth','foot, feet'],['mouse, mice','sheep, sheep']]));}],
    ["Can count and can't count",function(){return card("Can count and can't count",tbl([[H('Can count'),H("Can't count")],['an apple, two apples','rice, some rice'+sm('no a or an, no s')],['How many apples?','How much rice?'],['a lot of apples','a lot of rice']]))+
      card("Words we can't count",'<p class="gr-p">water, milk, rice, bread, money, homework, advice, information, furniture, news, luggage, music</p>')+
      card('To count them, add a word',tbl([['a glass of water','a bowl of rice'],['a piece of bread','a piece of advice']]));}],
    ['Tenses',function(){return card('Tenses',tbl([['Every day','I eat rice.<br>She eats rice.'],['Now','I am eating rice.<br>She is eating rice.'],['Yesterday, last week','I ate rice.<br>She ate rice.'],['Before now, no exact time','I have eaten rice.<br>She has eaten rice.'],['Tomorrow, next week','I will eat rice.<br>She is going to eat rice.']]))+
      card('Easy to mix up',tbl([['He, she, it: add s for every day.'+sm('She likes cake. He goes to school.')],['After do, does, did, can and will, use the basic verb.'+sm('Did you go? She can sing.')],['With yesterday, last or ago, use the past.'+sm('I went to school yesterday.')]]));}],
    ['Irregular verbs (go, went, gone)',function(){return card('Irregular verbs',tbl([[H('Now'),H('Past'),H('With have')]].concat('be|was, were|been,buy|bought|bought,come|came|come,do|did|done,drink|drank|drunk,eat|ate|eaten,find|found|found,get|got|gotten,give|gave|given,go|went|gone,have|had|had,know|knew|known,make|made|made,read|read|read,run|ran|run,say|said|said,see|saw|seen,sing|sang|sung,sit|sat|sat,sleep|slept|slept,speak|spoke|spoken,swim|swam|swum,take|took|taken,teach|taught|taught,think|thought|thought,write|wrote|written'.replace('was, were','was / were').split(',').map(function(r){return r.split('|');})),'third'));}]
  ];

  /* =================== TEACHER PANEL =================== */
  var css='.gr *{box-sizing:border-box}'+
   /* room for one more button, so the top bar stays on one line on a computer */
   '@media(min-width:601px) and (max-width:960px){.tbar{gap:8px}.tbar img{display:none}}'+
   '.gr{gap:12px!important;align-content:start}'+
   '.gr .gr-back{justify-self:start;background:#e3ebf9;color:#16223F;font:700 16px Fredoka,system-ui,sans-serif}'+
   '.gr-card{background:#fff;border-radius:14px;padding:14px;display:grid;gap:10px;min-width:0}'+
   '.gr-h{margin:0;font:700 20px/1.25 Fredoka,system-ui,sans-serif;color:#16223F}'+
   '.gr-in{display:block;width:100%;border:2px solid #cfd8ea;border-radius:12px;padding:10px 12px;font:600 17px/1.35 Nunito,system-ui,sans-serif;color:#16223F;background:#fff;min-height:48px;height:48px;resize:none;field-sizing:content;overflow:hidden auto}'+
   '@supports(field-sizing:content){.gr-in{height:auto;max-height:150px}}'+
   '.gr-in::placeholder{color:#6b7690;opacity:1}'+
   '.gr .gr-go{width:100%;min-height:46px;background:#EF8A68;color:#fff;font:700 17px Fredoka,system-ui,sans-serif}'+
   '.gr-out{border-top:2px solid #EEF2F9;padding-top:10px;display:grid;gap:8px}.gr-out:empty{display:none}'+
   '.gr-ok{background:#F0FAF4;border-radius:12px;padding:10px 12px;font:700 18px/1.35 Fredoka,system-ui,sans-serif;color:#16223F;overflow-wrap:anywhere}.gr-ok b{color:#1F7A48}'+
   '.gr-row{display:grid;grid-template-columns:min(38%,200px) 28px minmax(0,1fr);align-items:baseline;font:600 16px/1.35 Nunito,system-ui,sans-serif;color:#16223F;overflow-wrap:anywhere}'+
   '.gr-row s{color:#B3261E}.gr-row b{color:#1F7A48;font-weight:800}.gr-row small{display:block;font-size:14px;color:#5b6785}'+
   '.gr-n{margin:0;font:600 14px/1.4 Nunito,system-ui,sans-serif;color:#5b6785}.gr-p{margin:0;font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#16223F}'+
   '.gr-list{background:#fff;border-radius:14px;overflow:hidden}'+
   '.gr-list button{width:100%;min-height:54px;background:none;border:0;border-top:2px solid #EEF2F9;border-radius:0;padding:8px 14px;display:grid;grid-template-columns:1fr auto;align-items:center;text-align:left;font:700 17px Fredoka,system-ui,sans-serif;color:#16223F}'+
   '.gr-list button:first-child{border-top:0}.gr-list button:hover{background:#f4f7fc}.gr-list button:focus-visible{outline-offset:-3px}.gr-list i{font-style:normal;color:#8a93a8;font-size:22px}'+
   '.gr-t{width:100%;border-collapse:collapse;table-layout:fixed;font:600 16px/1.35 Nunito,system-ui,sans-serif;color:#16223F}'+
   '.gr-t td{border:0;border-top:2px solid #EEF2F9;padding:8px 8px 8px 0;text-align:left;vertical-align:top}'+
   '.gr-t tr:first-child td{border-top:0;padding-top:0}.gr-t tr:last-child td{padding-bottom:0}'+
   '.gr-t.key td:first-child{width:62px}.gr-t .k{font:700 19px/1.2 Fredoka,system-ui,sans-serif;white-space:nowrap}.gr-t .hd{font:700 16px Fredoka,system-ui,sans-serif;color:#5b6785}'+
   '.gr-t small{display:block;color:#5b6785;font-size:14px}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

  var G={open:false,slide:null,topic:-1,text:'',out:'',no:0};
  /* moving to another slide goes back to the notes */
  function isOpen(slide){if(G.open&&slide!==undefined&&slide!==G.slide){if(G.slide===null)G.slide=slide;else G.open=false;}return G.open;}
  function button(slide){return '<button class="tb'+(isOpen(slide)?' on':'')+'" id="tGram" title="Check a sentence, or look up a grammar rule. Only you see this.">Grammar</button>';}
  function inner(){
    if(G.topic>=0)return '<button class="gr-back" data-gr="list">← Grammar</button>'+TOPICS[G.topic][1]();
    return '<button class="gr-back" data-gr="close">← Back to notes</button>'+
      '<div class="gr-card"><p class="gr-h">Check a sentence</p><textarea class="gr-in" id="grIn" rows="1" maxlength="300" placeholder="Type a word or sentence" aria-label="Word or sentence to check" autocomplete="off" spellcheck="false">'+esc(G.text)+'</textarea>'+
      '<button class="gr-go" data-gr="check">Check</button><div class="gr-out" id="grOut" aria-live="polite">'+G.out+'</div></div>'+
      '<div class="gr-list">'+TOPICS.map(function(t,i){return '<button data-gr="t'+i+'">'+t[0]+'<i>›</i></button>';}).join('')+'</div>';
  }
  function panel(slide){var o=isOpen(slide);return '<div class="tmain gr" id="grPage"'+(o?'':' style="display:none"')+'>'+(o?inner():'')+'</div>';}
  /* words in the fixed sentence that are new, in green */
  function marked(a,b){
    var x=a.split(' '),y=b.split(' '),n=x.length,m=y.length,L=[],i,k;
    for(i=n;i>=0;i--){L[i]=[];for(k=m;k>=0;k--)L[i][k]=i===n||k===m?0:x[i]===y[k]?L[i+1][k+1]+1:Math.max(L[i+1][k],L[i][k+1]);}
    var out=[];i=0;
    for(k=0;k<m;){if(i<n&&x[i]===y[k]){out.push(esc(y[k]));i++;k++;}else if(i<n&&L[i+1][k]>=L[i][k+1])i++;else{out.push('<b>'+esc(y[k])+'</b>');k++;}}
    return out.join(' ');
  }
  function show(r,full){
    var miss=full?'':'<p class="gr-n">The spelling checker did not load, so this is only a short check. Check the internet and try again.</p>';
    if(!r.rows.length)return (full?'<div class="gr-ok">No mistakes found.</div><p class="gr-n">It can miss mistakes. Not sure? Look below.</p>':miss);
    return '<div class="gr-ok">'+marked(r.text,r.fixed)+'</div>'+r.rows.map(function(x){
      return '<div class="gr-row"><s>'+esc(x.from)+'</s><span>→</span><div><b>'+(x.to.trim()?esc(x.to.trim()):'(take it out)')+'</b>'+(x.why?'<small>'+esc(x.why)+'</small>':'')+'</div></div>';}).join('')+
      (miss||'<p class="gr-n">It can be wrong. Not sure? Look below.</p>');
  }
  function paint(doc){var o=doc.getElementById('grOut');if(o)o.innerHTML=G.out;}
  async function run(doc){
    var text=G.text.trim(),my=++G.no,l=null;
    if(!text){G.out='';paint(doc);return;}
    if(!ready){G.out='<p class="gr-n">Getting the checker ready. The first time takes a moment.</p>';paint(doc);}
    var nm=doc.getElementById('tName'),names=nm?nm.value.toLowerCase().split(/\s+/).filter(Boolean):[],r;
    try{l=await load();r=await check(text,l,names);}catch(e){l=null;r=await check(text,null,names);}
    if(my!==G.no)return;
    G.out=show(r,!!l);paint(doc);
  }
  function draw(doc){
    var p=doc.getElementById('grPage'),b=doc.getElementById('tGram');if(!p)return;
    var notes=doc.querySelector('.tmain:not(.gr)');
    p.innerHTML=G.open?inner():'';p.style.display=G.open?'':'none';if(notes)notes.style.display=G.open?'none':'';
    if(b)b.classList.toggle('on',G.open);
    (doc.defaultView||window).scrollTo(0,0);
  }
  function bind(host){
    host.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('button');if(!b)return;var doc=b.ownerDocument,g=b.dataset.gr;
      if(b.id==='tAssess'){G.open=false;return;} /* Assessment is on the notes page */
      if(b.id==='tGram'){G.open=!G.open;G.topic=-1;G.slide=null;if(G.open)load().catch(function(){});}
      else if(g==='close')G.open=false;
      else if(g==='list')G.topic=-1;
      else if(g==='check'){run(doc);return;}
      else if(g)G.topic=+g.slice(1);
      else return;
      if(G.open&&G.slide===null){var on=doc.querySelector('.dots .on');G.slide=on?+on.dataset.slide:null;}
      draw(doc);
      if(b.id==='tGram'&&G.open){var i=doc.getElementById('grIn');if(i)i.focus({preventScroll:true});}
    },true);
    host.addEventListener('input',function(e){if(e.target.id!=='grIn')return;G.text=e.target.value;G.no++;if(G.out){G.out='';paint(e.target.ownerDocument);}});
    host.addEventListener('keydown',function(e){if(e.target.id==='grIn'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();run(e.target.ownerDocument);}});
  }
  window.CSGrammar={button:button,panel:panel,isOpen:isOpen,bind:bind,check:check,load:load};
})();
