/* Cleverspeak rewards (2026-12-18, Marc: "add rewards, like stars, applause, something nice for the kids").
   Student screen: CSRewards.play(kind, stage) shows a short animation with a sound, on top of the slide.
   Teacher panel: CSRewards.KINDS lists the buttons (key, emoji, label).
   Sounds are made in the browser (no files). Keep this file ES2017. */
(function(){
  var KINDS=[['stars','⭐','Stars'],['applause','👏','Applause'],['confetti','🎉','Confetti'],['sticker','🏅','Sticker'],['bigwin','🏆','Big win']];
  var STICKERS=['Super!','Well done!','Amazing!','Great job!','You did it!','Fantastic!'];
  var css=
   '.csrw{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}'+
   '.csrw .cf{position:absolute;top:-40px;width:22px;height:34px;border-radius:5px;animation:csrwFall linear forwards}'+
   '@keyframes csrwFall{to{transform:translateY(1000px) rotate(720deg)}}'+
   '.csrw .em{position:absolute;font-size:110px;line-height:1;animation:csrwUp 1.8s ease-out forwards}'+
   '@keyframes csrwUp{0%{transform:translateY(60px) scale(.3);opacity:0}25%{transform:translateY(0) scale(1.15);opacity:1}80%{opacity:1}100%{transform:translateY(-140px) scale(1);opacity:0}}'+
   '.csrw .st{position:absolute;font-size:90px;line-height:1;animation:csrwTw 1.6s ease-out forwards}'+
   '@keyframes csrwTw{0%{transform:scale(0) rotate(-40deg);opacity:0}30%{transform:scale(1.3) rotate(10deg);opacity:1}70%{transform:scale(1) rotate(0);opacity:1}100%{transform:scale(.8);opacity:0}}'+
   '.csrw .badge{position:absolute;left:50%;top:50%;width:520px;height:520px;margin:-260px 0 0 -260px;display:grid;place-items:center;animation:csrwBadge 2.6s cubic-bezier(.3,1.5,.5,1) forwards}'+
   '.csrw .badge svg{position:absolute;inset:0;width:100%;height:100%}'+
   '.csrw .badge b{position:relative;font:700 78px/1 Fredoka,system-ui,sans-serif;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.25);transform:rotate(-8deg);text-align:center;max-width:380px}'+
   '@keyframes csrwBadge{0%{transform:scale(0) rotate(-30deg)}18%{transform:scale(1.1) rotate(4deg)}28%{transform:scale(1) rotate(0)}85%{transform:scale(1);opacity:1}100%{transform:scale(.6);opacity:0}}'+
   '.csrw .trophy{position:absolute;left:50%;top:50%;font-size:300px;line-height:1;margin:-170px 0 0 -150px;animation:csrwBadge 3s cubic-bezier(.3,1.5,.5,1) forwards}'+
   '@media(prefers-reduced-motion:reduce){.csrw *{animation-duration:.01s!important}}';
  try{var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}catch(e){}

  var AC=null;
  function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
  function tone(f,t0,dur,vol,type){var a=ac();if(!a)return;var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||'triangle';o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.18,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05);}
  function clap(t0,vol){var a=ac();if(!a)return;var n=Math.floor(a.sampleRate*.06),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
    var src=a.createBufferSource();src.buffer=b;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=1200+Math.random()*800;f.Q.value=.9;var g=a.createGain();g.gain.value=vol||.5;
    src.connect(f);f.connect(g);g.connect(a.destination);src.start(a.currentTime+t0);}
  var SND={
    stars:function(){[784,988,1175,1568].forEach(function(f,i){tone(f,i*.09,.35,.16);});},
    applause:function(){for(var i=0;i<70;i++){var t=Math.random()*2.2;clap(t,.25+Math.random()*.35*(1-t/2.6));}},
    confetti:function(){var a=ac();if(!a)return;clap(0,.9);var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(900,t+.35);
      g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.5);[1047,1319,1568].forEach(function(f,i){tone(f,.35+i*.08,.3,.12);});},
    sticker:function(){tone(1319,0,.5,.2,'sine');tone(1976,.12,.6,.16,'sine');},
    bigwin:function(){[523,659,784,1047,784,1047].forEach(function(f,i){tone(f,i*.13,i===5?.8:.25,.18,'square');});SND.applause();}
  };
  var COLS=['#EF8A68','#FFC83D','#5FA8E6','#29965C','#E0559A','#8E44AD'];
  function layer(stage){var l=document.createElement('div');l.className='csrw';stage.appendChild(l);setTimeout(function(){l.remove();},3600);return l;}
  function add(l,html){l.insertAdjacentHTML('beforeend',html);}
  function confetti(l,n){for(var i=0;i<n;i++)add(l,'<i class="cf" style="left:'+(Math.random()*1600)+'px;background:'+COLS[i%6]+';animation-duration:'+(1.6+Math.random()*1.4)+'s;animation-delay:'+(Math.random()*.5)+'s;transform:rotate('+(Math.random()*180)+'deg)"></i>');}
  function badge(text){var pts='';for(var i=0;i<24;i++){var r=i%2?220:250,a=i/24*Math.PI*2;pts+=(260+r*Math.cos(a))+','+(260+r*Math.sin(a))+' ';}
    return '<div class="badge"><svg viewBox="0 0 520 520"><polygon points="'+pts+'" fill="#EF8A68" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/><circle cx="260" cy="260" r="170" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8"/><circle cx="260" cy="260" r="150" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/></svg><b>'+text+'</b></div>';}
  function play(kind,stage,mute){
    if(!stage)return;var l=layer(stage),i;
    if(kind==='stars'){for(i=0;i<14;i++)add(l,'<span class="st" style="left:'+(100+Math.random()*1400)+'px;top:'+(140+Math.random()*600)+'px;animation-delay:'+(Math.random()*.6)+'s;opacity:0">⭐</span>');}
    if(kind==='applause'){for(i=0;i<7;i++)add(l,'<span class="em" style="left:'+(120+i*200+Math.random()*60)+'px;top:'+(420+Math.random()*260)+'px;animation-delay:'+(i*.15)+'s;opacity:0">👏</span>');}
    if(kind==='confetti')confetti(l,120);
    if(kind==='sticker')add(l,badge(STICKERS[Math.floor(Math.random()*STICKERS.length)]));
    if(kind==='bigwin'){add(l,'<span class="trophy">🏆</span>');confetti(l,90);}
    if(!mute)try{SND[kind]&&SND[kind]();}catch(e){}
  }
  window.CSRewards={KINDS:KINDS,play:play};
})();
