"""Builds the three kids' demo classes (level check): demo-5-7/, demo-8-11/ and demo-12-13/ index.html.
Same player as the lessons (tools/u2) + the demo core (tools/demo/core.js, panel.css) + one demo file (tools/demo/demo-*.js).
The Cleverspeak app opens these pages for demo classes. They are not course lessons, so they are not in books.json or on the lessons page.
Run: python3 tools/demo/build_demo.py   (edit the demo files, never the generated index.html)"""
import os,re
D=os.path.dirname(os.path.abspath(__file__));TL=os.path.dirname(D);R=os.path.dirname(TL);P=os.path.join(TL,'u2')
rd=lambda *a:open(os.path.join(*a),encoding='utf-8').read()
def swap(s,a,b):
    assert a in s,'player changed, not found: '+a[:70]
    return s.replace(a,b)
def cut(s,a,b):
    i=s.index(a);j=s.index(b,i);return s[:i]+s[j:]
def engine():
    e=rd(P,'engine.js')
    e=swap(e,'${TB?tbHtml(sl):','${TB?demoPanel(sl):')                       # the demo's own panel
    e=swap(e,"${n>=RECAP_SLIDE?assessHtml:''}",'')                             # the level check replaces the lesson assessment
    e=swap(e,"${showAssess&&n<RECAP_SLIDE?assessHtml:''}",'')
    e=cut(e,'<button class="tb${showAssess',"<div class=\"conn\" id=\"tConn\">")
    e=cut(e,"<details${openMore.ctl",'<p class="note">Keys:')
    e=swap(e,'<p class="note">Keys: Space = big button, → next slide, ← back, Esc stops sound, P pen. Nothing is locked: skip or go back any time.</p>','<p class="note">Keys: → next slide, ← back, P pen. Nothing is locked: skip or go back any time.</p>')
    e=swap(e,"if(d.rw){","if(d.dm){demoClick(d.dm);return;}\n  if(d.rw){")
    e=swap(e,"`Book %%BOOK%% · Unit %%UNIT%% · ${LESSON.title}`",'LESSON.title')
    e=swap(e,"Book %%BOOK%% · Unit %%UNIT%% · ${T(LESSON.title)}",'${T(LESSON.title)}')
    e=swap(e,"const OTHER_IDS=[","const OTHER_IDS=[].concat([]);const _unused=[")  # a new child: never carry a name over from a lesson
    e=swap(e,"addEventListener('hashchange',route);","demoInit();\naddEventListener('hashchange',route);")
    e=e.replace('Book %%BOOK%% · Unit %%UNIT%% · Lesson ${LESSON.num}','Demo class').replace('Book %%BOOK%% Unit %%UNIT%% Lesson ${LESSON.num}','Demo class')
    return e
for f in sorted(x for x in os.listdir(D) if re.match(r'demo-[\d-]+\.js$',x)):
    lid=f[:-3];src=rd(D,f);crew=lid=='demo-12-13'
    title=re.search(r'title:"([^"]+)"',src).group(1);ages=re.search(r'ages:"([^"]+)"',src).group(1);unit='b5u1' if crew else 'b4u2'
    rep=lambda s:s.replace('%%TITLE%%',title).replace('%%ID%%',lid)
    head=swap(rd(P,'head.html'),'%%TITLE%% Book %%BOOK%% Unit %%UNIT%% Lesson %%NUM%%','%%TITLE%% · Cleverspeak demo class')
    head=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="robots" content="noindex">',head)
    body=swap(rd(P,'body.html'),'Book %%BOOK%% · Unit %%UNIT%% · Lesson %%NUM%% · 25 minutes','Demo class · '+ages+' · 25 minutes')
    body=swap(body,'Start lesson with','Start the demo with')
    js=[rd(TL,'b5','base.js') if crew else rd(P,'prelude.js'),rd(TL,unit,'prelude.js'),rd(TL,'b3_art.js'),rd(TL,'b3_art2.js'),rd(TL,'b2x_art.js'),rd(TL,'b2x.js'),rd(TL,'b4_art.js'),rd(TL,'basic.js')]
    if crew:js.append(rd(TL,'b5_comic.js'))
    js+=['/* =================== THIS DEMO =================== */',src,rd(D,'core.js'),engine()]
    html=(rep(head)+rd(P,'extra.css')+rd(TL,unit,'extra.css')+rd(D,'panel.css')+'</style>'+rep(body)+
      ''.join('<script src="../shared/%s.js"></script>\n'%s for s in ('objects','pen','steps','translate','rewards'))+
      '<script>\n{\n'+rep('\n'.join(js))+'}\n</script>\n</body>\n</html>\n')
    left=re.findall(r'%%[A-Z]+%%',html);assert not left,left
    os.makedirs(os.path.join(R,lid),exist_ok=True);open(os.path.join(R,lid,'index.html'),'w',encoding='utf-8').write(html)
    print('built',lid,title,len(html))
