/* Cleverspeak lesson translate (shared by every lesson).
   The teacher types English in the teacher panel, sees it translated, and shows English + translation together
   as one caption on the student screen. The caption clears when the slide changes.
   Translation: Chrome's built-in translator first (free, on the teacher's computer, no account),
   else the free MyMemory web service (about 5,000 characters a day per computer).
   Teacher side: CSTrans.button() and CSTrans.panel() return HTML for the panel, CSTrans.bind(host, send, getWin) wires it,
   CSTrans.keepFocus(doc, fn) re-renders without losing the cursor in a text box.
   Student side: CSTrans.attachStudent(stageWrap), CSTrans.receive(msg) for {k:'trans'}, CSTrans.page() on slide change.
   Keep this file ES2017 (older Safari). */
(function(){
  var LANGS=[
    {k:'zh-Hant',name:'Traditional Chinese',chrome:'zh-Hant',mm:'zh-TW',tts:'zh-TW'},
    {k:'zh-Hans',name:'Simplified Chinese',chrome:'zh',mm:'zh-CN',tts:'zh-CN'},
    {k:'ja',name:'Japanese',chrome:'ja',mm:'ja',tts:'ja-JP'},
    {k:'ko',name:'Korean',chrome:'ko',mm:'ko',tts:'ko-KR'},
    {k:'vi',name:'Vietnamese',chrome:'vi',mm:'vi',tts:'vi-VN'}
  ];
  var FONT='Fredoka,Nunito,"Noto Sans TC","Noto Sans SC","Noto Sans JP","Noto Sans KR","PingFang TC","PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Microsoft JhengHei","Microsoft YaHei","Yu Gothic","Malgun Gothic",system-ui,sans-serif';
  var css=
   /* student caption, in 1600x900 stage pixels */
   '.cstr-cap{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);width:max-content;max-width:1420px;z-index:14;background:#fff;border:6px solid #16223F;border-radius:30px;padding:16px 32px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px 20px;align-items:center;box-shadow:0 10px 0 rgba(22,34,63,.18);animation:cstrpop .25s ease-out;pointer-events:none}'+
   '.cstr-cap[hidden]{display:none!important}'+
   '.cstr-cap .k{font:800 20px/1 Nunito,system-ui,sans-serif;color:#fff;background:#16223F;border-radius:999px;padding:8px 16px;text-align:center;white-space:nowrap}'+
   '.cstr-cap .k.t{background:#EF8A68}'+
   '.cstr-cap .en,.cstr-cap .tx{font:700 50px/1.2 '+FONT+';color:#16223F}'+
   '.cstr-cap .tx{color:#b4532f}'+
   '.cstr-cap .say{pointer-events:auto;cursor:pointer;width:72px;height:72px;border-radius:50%;border:5px solid #16223F;background:#fff;display:grid;place-items:center;padding:0}'+
   '.cstr-cap .say svg{width:40px;height:40px}.cstr-cap .say.t{border-color:#EF8A68}.cstr-cap .say.on{background:#FFE9DF}'+
   '.cstr-cap hr{grid-column:1/-1;margin:0;border:0;border-top:3px dashed #cdd8ee}'+
   '@keyframes cstrpop{from{opacity:0;transform:translate(-50%,14px)}}'+
   '@media(prefers-reduced-motion:reduce){.cstr-cap{animation:none}}'+
   /* teacher panel */
   '.cstr{padding:10px 16px 12px;max-width:860px;margin:0 auto;display:grid;gap:8px}'+
   '.cstr-in{background:#fff7f3;border:2px solid #f6d3c6;border-radius:14px;padding:10px;display:grid;gap:8px}'+
   '.cstr .r{display:flex;gap:8px;align-items:center;flex-wrap:wrap}'+
   '.cstr select,.cstr input{font:600 16px Nunito,system-ui,sans-serif;border:2px solid #cdd8ee;border-radius:10px;min-height:44px;padding:0 10px;background:#fff;color:#16223F}'+
   '.cstr input{flex:1;width:100%}'+
   '.cstr .via{font:700 12px Nunito,system-ui,sans-serif;color:#5b6785}'+
   '.cstr .out{min-height:44px;padding:8px 12px;border-radius:10px;background:#fff;border:2px dashed #f2b8a3;font:600 19px/1.3 '+FONT+';color:#b4532f}'+
   '.cstr .out.empty{color:#8b95ad;font:500 15px Nunito,system-ui,sans-serif}'+
   '.cstr .out.err{color:#991b1b;font:600 15px Nunito,system-ui,sans-serif}'+
   '.cstr .btn{position:static}.cstr .btn.trgo{background:#EF8A68;color:#fff}'+
   '.cstr-x{position:absolute;right:-18px;top:-18px;width:48px;height:48px;border-radius:50%;border:4px solid #fff;background:#16223F;color:#fff;font:700 24px/1 Nunito,system-ui,sans-serif;cursor:pointer;pointer-events:auto;display:grid;place-items:center}'+
   '.cstr .chips{display:flex;gap:6px;flex-wrap:wrap}'+
   '.cstr .chips button{min-height:34px;font-size:13px;background:#fde7de;color:#8a3a1d;border-radius:999px;padding:0 12px}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);

  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function langOf(k){for(var i=0;i<LANGS.length;i++)if(LANGS[i].k===k)return LANGS[i];return LANGS[0];}

  /* ---------- translating ---------- */
  /* The built-in translator is made ready in the background (warm), as soon as the teacher opens Translate or picks a
     language. A translation gives it CHROME_WAIT to answer; after that the online service is asked too, and the first
     answer wins. While it is still getting ready (downloading) after that, nobody waits for it again. */
  var CHROME_WAIT=1000,chromeTr={},chromeBad={},chromeLate={},memo={};
  function timeout(ms){return new Promise(function(_,rej){setTimeout(function(){rej(new Error('timeout'));},ms);});}
  function warm(L,win){
    if(chromeTr[L.k])return chromeTr[L.k];
    var TR=(win&&win.Translator)||window.Translator;
    if(!TR||chromeBad[L.k]>Date.now())return null;
    var pair={sourceLanguage:'en',targetLanguage:L.chrome};
    var p=chromeTr[L.k]=(async function(){
      var a=await Promise.race([TR.availability(pair),timeout(2500)]);
      if(a==='unavailable'){chromeBad[L.k]=Date.now()+864e5;throw new Error(a);}
      return TR.create(pair);   /* the first time for a language this includes Chrome's download */
    })();
    p.then(function(){chromeLate[L.k]=false;},function(){chromeLate[L.k]=false;if(chromeTr[L.k]===p)chromeTr[L.k]=null;chromeBad[L.k]=Math.max(chromeBad[L.k]||0,Date.now()+15000);});
    return p;
  }
  function viaChrome(text,L,win){
    var p=warm(L,win);if(!p)return null;
    return p.then(function(t){
      return t.translate(text).catch(function(e){if(chromeTr[L.k]===p)chromeTr[L.k]=null;throw e;}); /* e.g. its window was closed: make a new one next time */
    }).then(function(t){return {text:t,via:'Chrome'};});
  }
  async function viaWeb(text,L){
    var r=await fetch('https://api.mymemory.translated.net/get?langpair=en%7C'+L.mm+'&q='+encodeURIComponent(text));
    var j=await r.json();var out=j&&j.responseData&&j.responseData.translatedText;
    if(String(j.responseStatus)!=='200'||!out||/MYMEMORY WARNING/i.test(out))throw new Error(out||'failed');
    var d=document.createElement('textarea');d.innerHTML=out;return {text:d.value,via:'MyMemory (online)'};
  }
  /* the first one that works; fails only when both fail */
  function firstOf(a,b){return new Promise(function(res,rej){var bad=0;function no(e){if(++bad===2)rej(e);}a.then(res,no);b.then(res,no);});}
  async function find(text,L,win){
    var c=viaChrome(text,L,win);
    if(!c)return viaWeb(text,L);
    try{if(!chromeLate[L.k])return await Promise.race([c,timeout(CHROME_WAIT)]);}
    catch(e){if(chromeTr[L.k]&&e.message==='timeout'){chromeLate[L.k]=true;chromeTr[L.k].then(function(){chromeLate[L.k]=false;},function(){});}}
    return firstOf(viaWeb(text,L),Promise.race([c,timeout(8000)]));
  }
  /* The same text is only asked for once, also while its answer is still on the way */
  function translate(text,k,win){
    var key=k+'\u0001'+text;
    if(!memo[key]){memo[key]=find(text,langOf(k),win);memo[key].catch(function(){delete memo[key];});}
    return memo[key];
  }

  /* ---------- teacher side ---------- */
  var T={open:false,lang:store('cs-trans-lang')||LANGS[0].k,en:'',out:'',via:'',err:'',busy:false,recent:[]};
  try{T.recent=JSON.parse(store('cs-trans-recent')||'[]').slice(0,6);}catch(e){}
  if(!LANGS.some(function(l){return l.k===T.lang;}))T.lang=LANGS[0].k;
  var sendFn=null,getWin=null,reqNo=0,deb=null,lastShown=null;

  function button(){return '<button class="tb'+(T.open?' on':'')+'" id="tTrans" title="Type English, show it with a translation on the student screen">Translate</button>';}
  function outHtml(){
    if(T.err)return '<div class="out err" id="trOut">'+esc(T.err)+'</div>';
    if(!T.en.trim())return '<div class="out empty" id="trOut">Type in English. The translation shows here.</div>';
    if(!T.out)return '<div class="out empty" id="trOut">Translating…</div>';
    return '<div class="out" id="trOut">'+esc(T.out)+'</div>';
  }
  function panel(){
    if(!T.open)return '';
    return '<div class="cstr"><div class="cstr-in">'+
      '<div class="r"><select id="trLang" aria-label="Student\'s language">'+LANGS.map(function(l){return '<option value="'+l.k+'"'+(l.k===T.lang?' selected':'')+'>English → '+l.name+'</option>';}).join('')+'</select>'+
      '<span class="via" id="trVia">'+(T.via?'Translated by '+esc(T.via):'Free translation')+'</span></div>'+
      '<input id="trEn" value="'+esc(T.en)+'" placeholder="Type in English, then press Enter" aria-label="English text" autocomplete="off" maxlength="300">'+
      outHtml()+
      '<div class="r"><button class="btn trgo" id="trShow">Show on student screen</button><button class="btn" id="trSayTx" title="The student screen reads the translation out loud">🔊 Read translation aloud</button><button class="btn" id="trSayEn" title="The student screen reads the English out loud">🔊 Read English aloud</button><button class="btn" id="trHide">✕ Remove from student screen</button></div>'+
      (T.recent.length?'<div class="chips">'+T.recent.map(function(p,i){return '<button data-trp="'+i+'" title="Show again">'+esc(p)+'</button>';}).join('')+'</div>':'')+
    '</div></div>';
  }
  function paintOut(doc){
    var o=doc.getElementById('trOut');if(!o)return;
    var tmp=doc.createElement('div');tmp.innerHTML=outHtml();o.replaceWith(tmp.firstChild);
    var v=doc.getElementById('trVia');if(v)v.textContent=T.via?'Translated by '+T.via:'Free translation';
  }
  async function run(doc){
    var text=T.en.trim(),my=++reqNo;
    if(!text){T.out='';T.err='';T.busy=false;paintOut(doc);return null;}
    T.busy=true;T.err='';paintOut(doc);
    try{
      var r=await translate(text,T.lang,getWin&&getWin());
      if(my!==reqNo)return null;
      T.out=r.text;T.via=r.via;T.busy=false;paintOut(doc);return r.text;
    }catch(e){
      if(my!==reqNo)return null;
      T.busy=false;T.out='';T.err='Translation is not available right now. Check the internet, or use Chrome for the built-in translator.';paintOut(doc);return null;
    }
  }
  async function showNow(doc){
    clearTimeout(deb);
    var en=T.en.trim();if(!en)return;
    var tx=await run(doc);if(tx==null||T.en.trim()!==en)return;
    lastShown={en:en};sendFn&&sendFn({k:'trans',cmd:'show',en:en,tx:tx,lang:langOf(T.lang).name,tts:langOf(T.lang).tts});
    T.recent=[en].concat(T.recent.filter(function(p){return p!==en;})).slice(0,6);store('cs-trans-recent',JSON.stringify(T.recent));
  }
  function bind(host,send,win){
    sendFn=send;getWin=win;
    host.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('button');if(!b)return;var doc=b.ownerDocument;
      if(b.id==='tTrans'){T.open=!T.open;b.classList.toggle('on',T.open);
        var box=doc.querySelector('.cstr');
        if(T.open)warm(langOf(T.lang),getWin&&getWin());
        if(T.open&&!box){var tmp=doc.createElement('div');tmp.innerHTML=panel();var anchor=doc.getElementById('trAnchor');if(anchor)anchor.appendChild(tmp.firstChild);var i=doc.getElementById('trEn');if(i)i.focus();}
        if(!T.open&&box){box.remove();sendFn&&sendFn({k:'trans',cmd:'hide'});} /* closing Translate also clears the caption */
        return;}
      if(b.id==='trShow'){showNow(doc);return;}
      if(b.id==='trHide'){sendFn&&sendFn({k:'trans',cmd:'hide'});return;}
      if(b.id==='trSayTx'||b.id==='trSayEn'){var w=b.id==='trSayTx'?'tx':'en';var hasCap=lastShown&&lastShown.en===T.en.trim();if(!hasCap)showNow(doc).then(function(){sendFn&&sendFn({k:'trans',cmd:'speak',which:w});});else sendFn&&sendFn({k:'trans',cmd:'speak',which:w});return;}
      if(b.dataset.trp!==undefined){var p=T.recent[+b.dataset.trp];if(!p)return;T.en=p;var i2=doc.getElementById('trEn');if(i2)i2.value=p;showNow(doc);return;}
    });
    host.addEventListener('input',function(e){
      if(e.target.id!=='trEn')return;var doc=e.target.ownerDocument;T.en=e.target.value;T.out='';T.via='';
      clearTimeout(deb);deb=setTimeout(function(){run(doc);},450);paintOut(doc);
    });
    host.addEventListener('change',function(e){
      if(e.target.id!=='trLang')return;T.lang=e.target.value;store('cs-trans-lang',T.lang);warm(langOf(T.lang),getWin&&getWin());T.out='';T.via='';run(e.target.ownerDocument);
    });
    host.addEventListener('keydown',function(e){
      if(e.target.id==='trEn'&&e.key==='Enter'){e.preventDefault();showNow(e.target.ownerDocument);}
    });
  }
  /* Re-render the panel without losing the cursor in a text box */
  function keepFocus(doc,fn){
    var a=doc.activeElement,id=a&&a.id&&a.matches&&a.matches('input,textarea')?a.id:null,s=null,en=null;
    if(id){try{s=a.selectionStart;en=a.selectionEnd;}catch(e){}}
    fn();
    if(id){var n=doc.getElementById(id);if(n){n.focus();try{if(s!=null)n.setSelectionRange(s,en);}catch(e){}}}
  }

  /* ---------- student side ---------- */
  var cap=null,capLang='';
  var SPK='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 18h9l11-9v30l-11-9H6z" fill="#16223F"/><path d="M32 17q5 7 0 14M37 12q9 12 0 24" fill="none" stroke="#EF8A68" stroke-width="4" stroke-linecap="round"/></svg>';
  function attachStudent(wrap){
    if(cap||!wrap)return;
    cap=document.createElement('div');cap.className='cstr-cap';cap.hidden=true;cap.setAttribute('aria-live','polite');
    cap.innerHTML='<button class="cstr-x" title="Remove" aria-label="Remove the caption">✕</button><span class="k">English</span><span class="en"></span><button class="say" data-w="en" title="Read it out loud" aria-label="Read the English out loud">'+SPK+'</button><hr><span class="k t"></span><span class="tx"></span><button class="say t" data-w="tx" title="Read it out loud" aria-label="Read the translation out loud">'+SPK+'</button>';
    wrap.appendChild(cap);
    cap.querySelector('.cstr-x').addEventListener('click',function(e){e.stopPropagation();cap.hidden=true;try{speechSynthesis.cancel();}catch(x){}});
    cap.querySelectorAll('.say').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();speak(b.dataset.w);});});
  }
  function receive(m){
    if(!cap||!m)return;
    if(m.cmd==='hide'){cap.hidden=true;try{speechSynthesis.cancel();}catch(x){}return;}
    if(m.cmd==='speak'){speak(m.which);return;}
    if(m.cmd==='show'){
      cap.querySelector('.en').textContent=m.en||'';cap.querySelector('.tx').textContent=m.tx||'';cap.querySelector('.k.t').textContent=m.lang||'';capLang=m.tts||'';
      cap.hidden=false;cap.style.animation='none';void cap.offsetWidth;cap.style.animation='';
    }
  }
  function page(){if(cap)cap.hidden=true;}
  /* Read the caption out loud on the student screen (2026-12-18, Marc: young children can't read the translation).
     Uses the browser's voices: English (en-US) or the student's language. A computer without that language's voice
     reads with its default voice, so check once on the teaching computer. */
  function pickVoice(lang){var vs=[];try{vs=speechSynthesis.getVoices();}catch(e){}var lo=lang.toLowerCase(),base=lo.split('-')[0];
    var exact=vs.filter(function(v){return v.lang&&v.lang.replace('_','-').toLowerCase()===lo;});
    var near=vs.filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(base)===0;});
    var list=exact.length?exact:near;
    return list.filter(function(v){return /natural|online|google|premium|enhanced/i.test(v.name);})[0]||list[0]||null;}
  function speak(w){
    if(!cap||cap.hidden||!window.speechSynthesis)return;
    var text=cap.querySelector(w==='tx'?'.tx':'.en').textContent;if(!text)return;
    var lang=w==='tx'?(capLang||'en-US'):'en-US';
    try{speechSynthesis.cancel();}catch(e){}
    var u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.85;var v=pickVoice(lang);if(v)u.voice=v;
    var b=cap.querySelector('.say'+(w==='tx'?'.t':':not(.t)'));if(b)b.classList.add('on');
    u.onend=u.onerror=function(){if(b)b.classList.remove('on');};
    speechSynthesis.speak(u);
  }

  window.CSTrans={LANGS:LANGS,button:button,panel:panel,bind:bind,keepFocus:keepFocus,attachStudent:attachStudent,receive:receive,page:page,translate:translate};
})();
