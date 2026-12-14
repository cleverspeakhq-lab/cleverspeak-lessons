"""Builds the generated lesson pages (Unit 2 and later): b1uUlN/index.html.
Each page = the approved player (tools/u2/head.html, body.html, engine.js, prelude.js, extra.css)
+ optional unit extras (tools/uU/extra.css, tools/uU/prelude.js) + one lesson file (tools/uU/b1uUlN.js).
Run: python3 tools/build.py   (edit the lesson files, never the generated index.html)"""
import os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));P=os.path.join(R,'tools','u2')
rd=lambda d,f:open(os.path.join(d,f),encoding='utf-8').read()
opt=lambda d,f:rd(d,f) if os.path.exists(os.path.join(d,f)) else ''
for unit in sorted(int(x[1:]) for x in os.listdir(os.path.join(R,'tools')) if re.match(r'u\d+$',x)):
  U=os.path.join(R,'tools','u%d'%unit)
  for f in sorted(os.listdir(U)):
    m=re.match(r'(b1u%dl(\d))\.js$'%unit,f)
    if not m:continue
    lid,num=m.group(1),m.group(2);src=rd(U,f)
    title=re.search(r"title:\s*\"([^\"]+)\"",src).group(1)
    search=re.search(r"//\s*SEARCH:\s*(.+)",src).group(1).strip()
    rep=lambda s:s.replace('%%TITLE%%',title).replace('%%NUM%%',num).replace('%%ID%%',lid).replace('%%UNIT%%',str(unit)).replace('%%SEARCH%%',search.replace('"','&quot;'))
    extra_css=rd(P,'extra.css')+(opt(U,'extra.css') if unit!=2 else '')
    extra_js=opt(U,'prelude.js') if unit!=2 else ''
    html=(rep(rd(P,'head.html'))+extra_css+'</style>'+rep(rd(P,'body.html'))+
      '<script src="../shared/objects.js"></script>\n<script src="../shared/pen.js"></script>\n<script src="../shared/translate.js"></script>\n<script>\n{\n'+
      rd(P,'prelude.js')+'\n'+extra_js+'\n/* =================== THIS LESSON =================== */\n'+src+'\n'+rep(rd(P,'engine.js'))+'}\n</script>\n</body>\n</html>\n')
    os.makedirs(os.path.join(R,lid,'audio'),exist_ok=True)
    open(os.path.join(R,lid,'index.html'),'w',encoding='utf-8').write(html)
    ar=os.path.join(R,lid,'audio','README.md')
    if not os.path.exists(ar):open(ar,'w').write("Upload this lesson's MP3 voice files here. File names are listed in [AUDIO.md](../../AUDIO.md).\n")
    print('built',lid,title,len(html))
