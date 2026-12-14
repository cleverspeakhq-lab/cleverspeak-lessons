"""Builds the Unit 2 lesson pages (b1u2l1..b1u2l4/index.html).
Each page = the approved Lesson 1-4 player (tools/u2/head.html, body.html, engine.js) + Unit 2 styles + one lesson file (tools/u2/b1u2lN.js).
Run: python3 tools/build_u2.py   (edit the lesson files, never the generated index.html)"""
import os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));U=os.path.join(R,'tools','u2')
rd=lambda f:open(os.path.join(U,f),encoding='utf-8').read()
for f in sorted(os.listdir(U)):
    m=re.match(r'(b1u2l(\d))\.js$',f)
    if not m:continue
    lid,num=m.group(1),m.group(2);src=rd(f)
    title=re.search(r"title:\s*\"([^\"]+)\"",src).group(1)
    search=re.search(r"//\s*SEARCH:\s*(.+)",src).group(1).strip()
    rep=lambda s:s.replace('%%TITLE%%',title).replace('%%NUM%%',num).replace('%%ID%%',lid).replace('%%SEARCH%%',search.replace('"','&quot;'))
    html=(rep(rd('head.html'))+rd('extra.css')+'</style>'+rep(rd('body.html'))+
      '<script src="../shared/objects.js"></script>\n<script src="../shared/pen.js"></script>\n<script src="../shared/translate.js"></script>\n<script>\n{\n'+
      rd('prelude.js')+'\n/* =================== THIS LESSON =================== */\n'+src+'\n'+rd('engine.js')+'}\n</script>\n</body>\n</html>\n')
    os.makedirs(os.path.join(R,lid,'audio'),exist_ok=True)
    open(os.path.join(R,lid,'index.html'),'w',encoding='utf-8').write(html)
    ar=os.path.join(R,lid,'audio','README.md')
    if not os.path.exists(ar):open(ar,'w').write("Upload this lesson's MP3 voice files here. File names are listed in [AUDIO.md](../../AUDIO.md).\n")
    print('built',lid,title,len(html))
