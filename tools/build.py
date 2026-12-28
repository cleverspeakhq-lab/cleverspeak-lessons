"""Builds the generated lesson pages (Unit 2 and later): b1uUlN/index.html.
Each page = the approved player (tools/u2/head.html, body.html, engine.js, prelude.js, extra.css)
+ optional unit extras (tools/uU/extra.css, tools/uU/prelude.js) + one lesson file (tools/uU/b1uUlN.js).
Book 4 adds tools/b4_art.js. Book 5+ (comic crew): tools/b5/base.js replaces tools/u2/prelude.js and tools/b5_comic.js is added.
Run: python3 tools/build.py   (edit the lesson files, never the generated index.html)"""
import os,re,sys
ONLY=set(sys.argv[1:])   # python3 tools/build.py b1u4l1 = build only that lesson
# Lessons with the teacher's Grammar button (shared/grammar.js). Trial 2026-12-28: one lesson, until Marc says all.
GRAMMAR={'b1u4l1'}
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));P=os.path.join(R,'tools','u2')
rd=lambda d,f:open(os.path.join(d,f),encoding='utf-8').read()
opt=lambda d,f:rd(d,f) if os.path.exists(os.path.join(d,f)) else ''
# Book 1 units live in tools/uU/ (lessons b1uUlN.js); Book 2+ units in tools/bBuU/ (lessons bBuUlN.js).
UNITS=sorted([(1,int(x[1:]),x) for x in os.listdir(os.path.join(R,'tools')) if re.match(r'u\d+$',x)]+
  [(int(m.group(1)),int(m.group(2)),x) for x in os.listdir(os.path.join(R,'tools')) for m in [re.match(r'b(\d+)u(\d+)$',x)] if m])
for book,unit,d in UNITS:
  U=os.path.join(R,'tools',d)
  for f in sorted(os.listdir(U)):
    m=re.match(r'(b%du%dl(\d)(?:-[a-z]+)?)\.js$'%(book,unit),f)
    if not m or (ONLY and m.group(1) not in ONLY):continue
    lid,num=m.group(1),m.group(2);src=rd(U,f)
    title=re.search(r"title:\s*\"([^\"]+)\"",src).group(1)
    search=re.search(r"//\s*SEARCH:\s*(.+)",src).group(1).strip()
    rep=lambda s:s.replace('%%TITLE%%',title).replace('%%NUM%%',num).replace('%%ID%%',lid).replace('%%UNIT%%',str(unit)).replace('%%BOOK%%',str(book)).replace('%%SEARCH%%',search.replace('"','&quot;'))
    extra_css=rd(P,'extra.css')+(opt(U,'extra.css') if (book,unit)!=(1,2) else '')
    extra_js=opt(U,'prelude.js') if (book,unit)!=(1,2) else ''
    html=(rep(rd(P,'head.html'))+extra_css+'</style>'+rep(rd(P,'body.html'))+
      '<script src="../shared/objects.js"></script>\n<script src="../shared/pen.js"></script>\n<script src="../shared/steps.js"></script>\n<script src="../shared/translate.js"></script>\n<script src="../shared/rewards.js"></script>\n'+('<script src="../shared/grammar.js"></script>\n' if lid in GRAMMAR else '')+'<script>\n{\n'+
      (rd(os.path.join(R,'tools','b5'),'base.js') if book>=5 else rd(P,'prelude.js'))+'\n'+extra_js+'\n'+(rd(os.path.join(R,'tools'),'b3_art.js')+'\n'+(rd(os.path.join(R,'tools'),'b3_art2.js')+'\n' if (book,unit)>=(3,5) else '') if book>=3 else '')+(rd(os.path.join(R,'tools'),'b2x_art.js')+'\n'+rd(os.path.join(R,'tools'),'b2x.js')+'\n' if 'b2xMake(' in src else '')+(rd(os.path.join(R,'tools'),'b4_art.js')+'\n' if book==4 else '')+(rd(os.path.join(R,'tools'),'basic.js')+'\n' if ('bbAfter(' in src or book>=5) else '')+(rd(os.path.join(R,'tools'),'b5_comic.js')+'\n' if book>=5 else '')+'/* =================== THIS LESSON =================== */\n'+src+'\n'+rep(rd(P,'engine.js'))+'}\n</script>\n</body>\n</html>\n')
    os.makedirs(os.path.join(R,lid,'audio'),exist_ok=True)
    open(os.path.join(R,lid,'index.html'),'w',encoding='utf-8').write(html)
    ar=os.path.join(R,lid,'audio','README.md')
    if not os.path.exists(ar):open(ar,'w').write("Upload this lesson's MP3 voice files here. File names are listed in [AUDIO.md](../../AUDIO.md).\n")
    print('built',lid,title,len(html))
