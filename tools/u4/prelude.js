/* =================== SHARED DATA (Unit 4: Home) =================== */
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const FAM=['mother','father','brother','sister','grandmother','grandfather'];
const FOOD1=['juice','chicken','fish','icecream']; // Lesson 2
const FOOD2=['pizza','rice','cake','bread'];       // Lesson 4
const FW=k=>CSObj.word(k); // "ice cream"
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
// Home backdrop (wall, window, pictures, floor). No words.
function homeBg(add){add(`<div class="room">${CSObj.home()}</div>`);}
// A centred sentence frame. html may contain GAP.
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
// Official family art (Marc 2026-12-14): each friend's own parents. Mother/father use it when a family is given; other people are drawn stand-ins.
const FAMDIR='../shared/families/';
const PARENTS=['mother','father'];
function famPhoto(c){return FAMDIR+c+'_family.jpg';}
function personArt(k,fam){return fam&&PARENTS.includes(k)?`<img class="photo" src="${FAMDIR}${fam}_${k}.png" alt="">`:CSObj.svg(k);}
// Where the heads are in each family photo (percent of the photo), for tap rings.
const FHOT={isla:{father:[26,38],mother:[75,46],self:[57,66]},zoe:{father:[26,35],mother:[68,47],self:[46,67]},leo:{father:[29,38],mother:[76,45],self:[52,59]},alex:{father:[23,38],mother:[72,47],self:[45,64]}};
// A framed family photo. o: hl ('mother' / 'father' / 'self'), tl (label), act (true = tap rings send p:<who>).
function photo(c,x,y,w,o){o=o||{};const h=w*425/680;let s=`<div class="fphoto" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${o.tl?`<div class="tl">${T(o.tl)}</div>`:''}<img src="${famPhoto(c)}" alt=""></div>`;
  const d=w*.3;Object.keys(FHOT[c]).forEach(k=>{const [px,py]=FHOT[c][k];const on=o.hl===k;if(!on&&!o.act)return;
    s+=`<div class="hot${on?' hl':''}" style="left:${x+14+px/100*(w-28)-d/2}px;top:${y+14+py/100*(h-28)-d/2}px;width:${d}px;height:${d}px"${o.act?` data-act="p:${k}"`:''}>${on&&k!=='self'?`<span class="lab">${k}</span>`:''}</div>`;});
  return s;}
// A person or food picture you can tap. o: hl, ok, dim, hide, lab (true = word), id, attr, q (covered with "?"), pop.
function pp(k,x,y,w,o){o=o||{};return `<div class="pp${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.hide?' hide':''}${o.pop&&fresh(o.pop)?' pop':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${w}px"${o.attr?' '+o.attr:''}>${o.q?'<div class="q">?</div>':personArt(k,o.fam)}${o.lab?`<span class="lab">${T(FW(k))}</span>`:''}</div>`;}
// A plate with food, and an optional lid. o: lid (true = closed), hl, attr, id, lab.
function dish(k,x,y,w,o){o=o||{};return `<div class="dish${o.hl?' hl':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${w*.8}px"${o.attr?' '+o.attr:''}>${CSObj.svg('plate')}${k?`<div class="food">${CSObj.svg(k)}</div>`:''}${o.lid!==undefined?`<div class="lidc${o.lid?'':' open'}">${CSObj.svg('cover')}</div>`:''}${o.lab&&k&&!o.lid?`<div class="olab" style="position:absolute;left:50%;bottom:-30px;transform:translateX(-50%);background:var(--coral);color:#fff;border-radius:999px;padding:0 20px;font:700 34px Fredoka,system-ui,sans-serif;white-space:nowrap;z-index:4">${T(FW(k))}</div>`:''}</div>`;}
function table(x,y,w){return `<div class="table" style="left:${x}px;top:${y}px;width:${w}px"></div>`;}
// Like / don't like marker (never "wrong": a dislike is a valid answer).
function prefMark(v,x,y,s){if(!v)return '';return `<div class="pref" style="left:${x}px;top:${y}px${s?';width:'+s+'px;height:'+s+'px':''}">${CSObj.svg(v==='y'?'like':'nolike')}</div>`;}
// The framed family picture: six people in two rows. o.hl = person lit up, o.only = show only that person, o.ok = list found.
function famPicture(x,y,w,h,o){o=o||{};const order=o.order||FAM;let s=`<div class="fframe" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${o.tl?`<div class="tl">${T(o.tl)}</div>`:''}<div class="in"></div></div>`;
  const cw=(w-36)/3,ch=(h-36)/2,ps=Math.min(cw,ch)*.9;
  order.forEach((k,i)=>{const cx=x+18+(i%3)*cw+cw/2,cy=y+18+Math.floor(i/3)*ch+ch/2;
    const hide=o.only&&o.only!==k;
    s+=pp(k,cx-ps/2,cy-ps/2,ps,{fam:o.fam,hl:o.hl===k,ok:o.ok&&o.ok.includes(k),hide,lab:o.lab,attr:`data-act="p:${k}"`,id:'p_'+k});});
  return s;}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(objHtml(b.k,1380,160+i*200,120,{card:1,h:120,col:b.col,hl:on,dim:!on,pop:on}));if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Teacher response guidance (Jaypee's Unit 4 brief): expand, recast, never judge a preference.
const GUIDE_U4=[['"My grandma."','"This is your grandmother. Who\'s this?" Expand, keep their word.'],['"Fish no."','"You don\'t like fish. What about chicken?" Recast without judging.'],['"Thanks."','"You\'re welcome!" Accept it, model the target.'],['"Pizza."','"Yes, this is pizza. Do you like pizza?" Label to sentence.'],['Avoids family or food talk','Switch to a Cleverspeak friend, a pretend family or a pretend preference.'],['Silence or unsure','Offer a choice, a gesture or a sentence starter. Give wait time.']];
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
