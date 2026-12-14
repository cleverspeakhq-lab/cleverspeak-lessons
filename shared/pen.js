/* Cleverspeak lesson pen (shared by every lesson).
   The teacher draws straight on the student screen: pen colours, highlighter, eraser, text boxes, clear.
   Drawings are kept per slide for the session. Works with mouse, touch and stylus.
   Use: CSPen.attach(stageWrapElement, 1600, 900) on the student screen, CSPen.page(slideNumber) when the slide changes,
   CSPen.command('toggle'|'on'|'off'|'clear') from the teacher panel, CSPen.onChange = fn(isOn) to report state.
   Keep this file ES2017 (older Safari). */
(function(){
  var COLORS=[['#EF8A68','Coral'],['#16223F','Navy'],['#2467C9','Blue'],['#29965C','Green']];
  var HL='#FFC83D';
  var css='.cspen-cv{position:absolute;left:0;top:0;width:100%;height:100%;z-index:15;pointer-events:none;touch-action:none}'+
   '.cspen-on .cspen-cv{pointer-events:auto;cursor:crosshair}'+
   '.cspen-bar{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:60;display:flex;gap:6px;align-items:center;padding:6px 8px;border-radius:999px;background:rgba(14,24,56,.92);box-shadow:0 4px 14px rgba(0,0,0,.25);font:700 14px Nunito,system-ui,sans-serif}'+
   '.cspen-bar[hidden]{display:none!important}'+
   '.cspen-bar button{min-height:0;width:36px;height:36px;padding:0;border-radius:50%;border:3px solid transparent;background:rgba(255,255,255,.14);color:#fff;font:700 16px Nunito,system-ui,sans-serif;cursor:pointer;display:grid;place-items:center}'+
   '.cspen-bar button.sw{border-color:rgba(255,255,255,.6)}'+
   '.cspen-bar button.on{border-color:#fff;box-shadow:0 0 0 2px #EF8A68}'+
   '.cspen-bar button.wide{width:auto;border-radius:999px;padding:0 12px;font-size:13px}'+
   '.cspen-bar i{width:1px;height:24px;background:rgba(255,255,255,.25);margin:0 2px}'+
   '.cspen-tx{position:absolute;left:0;top:0;width:100%;height:100%;z-index:16;pointer-events:none}'+
   '.cspen-tb{position:absolute;display:flex;align-items:center;gap:6px;pointer-events:none;transform:translateY(-50%)}'+
   '.cspen-on .cspen-tb{pointer-events:auto}'+
   '.cspen-tb .ed{min-width:40px;padding:4px 16px;border-radius:16px;background:rgba(255,255,255,.88);font:700 54px/1.15 Fredoka,Nunito,system-ui,sans-serif;white-space:pre;outline:none;cursor:text}'+
   '.cspen-tb .ed:focus{box-shadow:0 0 0 4px rgba(239,138,104,.7)}'+
   '.cspen-tb .h{display:none;width:44px;height:44px;border-radius:50%;border:0;background:#16223F;color:#fff;font:700 22px Nunito,system-ui,sans-serif;cursor:move;padding:0;min-height:0;touch-action:none}'+
   '.cspen-tb .h.x{cursor:pointer;background:#EF8A68}'+
   '.cspen-on .cspen-tb .h{display:grid;place-items:center}'+
   '.cspen-toggle{position:fixed;right:42px;bottom:8px;z-index:50;min-height:0;width:28px;height:28px;padding:0;border-radius:8px;border:0;background:rgba(255,255,255,.18);color:rgba(255,255,255,.7);font:700 14px Nunito,system-ui,sans-serif;opacity:.35;cursor:pointer}'+
   '.cspen-toggle:hover,.cspen-toggle:focus-visible,.cspen-toggle.on{opacity:1;background:#fff;color:#16223F}';
  var P={on:false,tool:'pen',color:COLORS[0][0],pages:{},texts:{},cur:null,onChange:null};
  var wrap,cv,ctx,bar,tog,tx,W=1600,H=900,DPR=2,drawing=null;
  function texts(){var k=String(P.cur);return P.texts[k]||(P.texts[k]=[]);}
  function strokes(){var k=String(P.cur);return P.pages[k]||(P.pages[k]=[]);}
  function style(s){
    ctx.globalCompositeOperation=s.tool==='eraser'?'destination-out':'source-over';
    ctx.globalAlpha=s.tool==='hl'?0.4:1;
    ctx.strokeStyle=s.tool==='hl'?HL:s.color;ctx.lineWidth=s.tool==='hl'?30:s.tool==='eraser'?46:7;
    ctx.lineCap='round';ctx.lineJoin='round';
  }
  function drawStroke(s){
    var p=s.pts;if(!p.length)return;style(s);ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);
    if(p.length===1)ctx.lineTo(p[0][0]+0.1,p[0][1]);
    for(var i=1;i<p.length-1;i++){var mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;ctx.quadraticCurveTo(p[i][0],p[i][1],mx,my);}
    if(p.length>1)ctx.lineTo(p[p.length-1][0],p[p.length-1][1]);
    ctx.stroke();
  }
  function redraw(){if(!ctx)return;ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(DPR,0,0,DPR,0,0);
    var a=strokes();for(var i=0;i<a.length;i++)drawStroke(a[i]);if(drawing)drawStroke(drawing);}
  function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
  function down(e){if(!P.on)return;e.preventDefault();e.stopPropagation();
    if(P.tool==='text'){var q=pt(e),it={x:q[0],y:q[1],c:P.color,t:''};texts().push(it);setTimeout(function(){var ed=renderText(it);ed.focus();},0);return;}try{cv.setPointerCapture(e.pointerId);}catch(_){}
    drawing={tool:P.tool,color:P.color,pts:[pt(e)]};redraw();}
  function move(e){if(!drawing)return;e.preventDefault();var ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    for(var i=0;i<ev.length;i++)drawing.pts.push(pt(ev[i]));redraw();}
  function up(){if(!drawing)return;strokes().push(drawing);drawing=null;redraw();}
  // Text boxes: typed by the teacher, movable (grip) and deletable (x). Empty boxes vanish.
  function renderTexts(){if(!tx)return;tx.innerHTML='';var a=texts();for(var i=0;i<a.length;i++)renderText(a[i]);}
  function renderText(it){
    var d=document.createElement('div');d.className='cspen-tb';d.style.left=it.x+'px';d.style.top=it.y+'px';
    var g=document.createElement('button');g.type='button';g.className='h';g.textContent='✥';g.title='Move';g.setAttribute('aria-label','Move text');
    var ed=document.createElement('div');ed.className='ed';ed.contentEditable='true';ed.spellcheck=false;ed.style.color=it.c;ed.textContent=it.t;
    var x=document.createElement('button');x.type='button';x.className='h x';x.textContent='✕';x.title='Delete';x.setAttribute('aria-label','Delete text');
    d.appendChild(g);d.appendChild(ed);d.appendChild(x);tx.appendChild(d);
    var remove=function(){var a=texts(),i=a.indexOf(it);if(i>=0)a.splice(i,1);if(d.parentNode)d.parentNode.removeChild(d);};
    ed.addEventListener('input',function(){it.t=ed.textContent;});
    ed.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape'||(e.key==='Enter'&&!e.shiftKey)){e.preventDefault();ed.blur();}});
    ed.addEventListener('blur',function(){if(!it.t.trim())remove();});
    ed.addEventListener('pointerdown',function(e){e.stopPropagation();});
    x.addEventListener('pointerdown',function(e){e.stopPropagation();e.preventDefault();remove();});
    g.addEventListener('pointerdown',function(e){e.stopPropagation();e.preventDefault();try{g.setPointerCapture(e.pointerId);}catch(_){}
      var s=pt(e),ox=it.x,oy=it.y;
      var mv=function(ev){var q=pt(ev);it.x=ox+q[0]-s[0];it.y=oy+q[1]-s[1];d.style.left=it.x+'px';d.style.top=it.y+'px';};
      var en=function(){g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',en);g.removeEventListener('pointercancel',en);};
      g.addEventListener('pointermove',mv);g.addEventListener('pointerup',en);g.addEventListener('pointercancel',en);});
    d.addEventListener('click',function(e){e.stopPropagation();});
    return ed;
  }
  function btn(html,title,fn,cls){var b=document.createElement('button');b.type='button';b.innerHTML=html;b.title=title;b.setAttribute('aria-label',title);if(cls)b.className=cls;
    b.addEventListener('click',function(e){e.stopPropagation();fn();});return b;}
  function syncBar(){if(!bar)return;bar.hidden=!P.on;tog.classList.toggle('on',P.on);if(wrap)wrap.classList.toggle('cspen-on',P.on);
    var bs=bar.querySelectorAll('button[data-t]');for(var i=0;i<bs.length;i++){var b=bs[i];b.classList.toggle('on',b.dataset.t==='pen'?((P.tool==='pen'||P.tool==='text')&&b.dataset.c===P.color):b.dataset.t===P.tool);}
    if(cv)cv.style.cursor=P.on?cursorFor(P.tool,P.color):'';}
  // While the pen is on, the mouse pointer becomes the tool itself (pen in its colour, highlighter, eraser, text), so it is clear the pen is working.
  function cursorFor(tool,color){
    var body,hot='3 29';
    if(tool==='hl')body="<path d='M4 28l3-8L22 5l5 5L12 25z' fill='#FFF' stroke='#FFF' stroke-width='4' stroke-linejoin='round'/><path d='M4 28l3-8L22 5l5 5L12 25z' fill='"+HL+"' stroke='#1A1A1A' stroke-width='1.6' stroke-linejoin='round'/><path d='M4 28l3-8 5 5z' fill='#E0A400' stroke='#1A1A1A' stroke-width='1.2'/>";
    else if(tool==='eraser'){body="<path d='M4 21l11-11 8 8-7 7H8z' fill='#FFF' stroke='#FFF' stroke-width='4' stroke-linejoin='round'/><path d='M4 21l11-11 8 8-7 7H8z' fill='#FD8AA6' stroke='#1A1A1A' stroke-width='1.6' stroke-linejoin='round'/><path d='M15 10l8 8' stroke='#1A1A1A' stroke-width='1.6'/>";hot='8 24';}
    else if(tool==='text')return 'text';
    else body="<path d='M3 29l2-7L22 5l5 5L10 27z' fill='#FFF' stroke='#FFF' stroke-width='4' stroke-linejoin='round'/><path d='M3 29l2-7L22 5l5 5L10 27z' fill='"+(color||'#EF8A68')+"' stroke='#1A1A1A' stroke-width='1.6' stroke-linejoin='round'/><path d='M5 22l5 5' stroke='#1A1A1A' stroke-width='1.4'/><path d='M3 29l1.2-4.2 3 3z' fill='#1A1A1A'/><path d='M19 8l5 5' stroke='#1A1A1A' stroke-width='1.4'/>";
    return 'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>"+body+"</svg>")+'") '+hot+', crosshair';
  }
  function set(on){P.on=!!on;drawing=null;syncBar();if(P.onChange)P.onChange(P.on);}
  function buildBar(){
    bar=document.createElement('div');bar.className='cspen-bar';bar.hidden=true;
    COLORS.forEach(function(c){var b=btn('',c[1],function(){if(P.tool!=='text')P.tool='pen';P.color=c[0];syncBar();},'sw');b.style.background=c[0];b.dataset.t='pen';b.dataset.c=c[0];bar.appendChild(b);});
    var h=btn('<svg width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="7" rx="2" fill="'+HL+'"/></svg>','Highlighter',function(){P.tool='hl';syncBar();});h.dataset.t='hl';bar.appendChild(h);
    var er=btn('<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 16l8-8 6 6-5 5H8z" fill="#fff"/><path d="M12 8l6 6" stroke="#EF8A68" stroke-width="2"/></svg>','Eraser',function(){P.tool='eraser';syncBar();});er.dataset.t='eraser';bar.appendChild(er);
    var tt=btn('Aa','Text: click the slide and type',function(){P.tool='text';syncBar();});tt.dataset.t='text';bar.appendChild(tt);
    bar.appendChild(document.createElement('i'));
    bar.appendChild(btn('Clear','Clear this slide',function(){api.command('clear');},'wide'));
    bar.appendChild(btn('✕','Pen off (P)',function(){set(false);}));
    bar.addEventListener('pointerdown',function(e){e.stopPropagation();});
    document.body.appendChild(bar);
    tog=btn('✎','Pen (or press P)',function(){set(!P.on);},'cspen-toggle');document.body.appendChild(tog);
  }
  var api={
    attach:function(el,w,h){
      if(wrap)return;wrap=el;W=w||1600;H=h||900;
      var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
      cv=document.createElement('canvas');cv.className='cspen-cv';cv.width=W*DPR;cv.height=H*DPR;ctx=cv.getContext('2d');wrap.appendChild(cv);
      cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);
      cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('lostpointercapture',up);
      cv.addEventListener('click',function(e){if(P.on)e.stopPropagation();});
      tx=document.createElement('div');tx.className='cspen-tx';wrap.appendChild(tx);
      buildBar();
      addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.isContentEditable||(e.target.matches&&e.target.matches('input,textarea,select')))return;
        if(e.key==='p'||e.key==='P')set(!P.on);else if(e.key==='Escape'&&P.on)set(false);});
      redraw();
    },
    page:function(k){if(String(k)===String(P.cur))return;drawing=null;P.cur=k;redraw();renderTexts();},
    command:function(c){if(c==='toggle')set(!P.on);else if(c==='on')set(true);else if(c==='off')set(false);else if(c==='clear'){P.pages[String(P.cur)]=[];P.texts[String(P.cur)]=[];drawing=null;redraw();renderTexts();}},
    isOn:function(){return P.on;},
    set onChange(f){P.onChange=f;}
  };
  window.CSPen=api;
})();
