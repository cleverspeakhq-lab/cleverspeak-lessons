"""Writes the Book 5 to 8 sections of the lessons page (index.html) and books.json from tools/crew/books/*.js.
Run after build_crew.py:  python3 tools/crew/catalog.py && python3 tools/check_books.py"""
import datetime,html,json,os,re,subprocess
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(H));B=os.path.join(H,'books')
NAMES={int(k):v['name'] for k,v in json.load(open(os.path.join(H,'books.json'),encoding='utf-8')).items()}
js="const fs=require('fs');const o={};for(const f of process.argv.slice(1)){const m=/b(\\d)u(\\d)/.exec(f);o[m[1]+'_'+m[2]]=new Function('return '+fs.readFileSync(f,'utf8'))();}process.stdout.write(JSON.stringify(o));"
files=sorted(os.path.join(B,f) for f in os.listdir(B) if re.match(r'b\du\d\.js$',f))
data=json.loads(subprocess.run(['node','-e',js]+files,capture_output=True,text=True,check=True).stdout)
INFO={
5:dict(level='Older Beginner',line='Older beginners · comic series · 25 minutes each',
  prior=['Everyday words for school, food, family and free time.','Simple sentences like "I like music." and "I play soccer."','It helps if the student can read short, simple sentences.'],
  place=['Use Book 5 instead of the earlier books for students aged 12 to 14 who are beginners.','Unit 1 is about names, places and feelings. Start there if the student cannot introduce themselves yet.','Unit 2 goes straight to "Yesterday, I played ...", so start there if the student can already say what they like and do.','If the student knows only a few words, plan extra practice of everyday words between Unit 1 and Unit 2.']),
6:dict(level='Confident Beginner',line='Confident beginners · comic series · 25 minutes each',
  prior=['Everything in Book 5.','Talking about yesterday and weekend plans in short sentences.','Asking for help, giving simple steps and comparing two things.'],
  place=['Start here if the student can keep a short chat going and can say what they did yesterday.','The student can say "I\'m going to ..." and "Let\'s ..." but still needs help to add reasons or tell a longer story.']),
7:dict(level='Elementary',line='Elementary · comic series · 25 minutes each',
  prior=['Everything in Book 6.','Describing people, giving directions, ordering food and telling a short story in order.','Giving a reason with "because".'],
  place=['Start here if the student can tell a short story and make a plan with a friend.','The student is ready to ask follow-up questions, share opinions and work through small problems in conversation.']),
8:dict(level='Elementary',line='Elementary · presenting and sharing · comic series · 25 minutes each',
  prior=['Everything in Book 7.','Giving opinions with reasons and agreeing on a plan.','Asking and answering follow-up questions.'],
  place=['Start here if the student talks well with one person and is ready to speak to a group.','The language is familiar on purpose. The new skill is speaking up: opening a short talk, giving details and answering questions.'])}
pic=lambda s:s.strip().split(' ',1)[1].strip()
def sentences(l):
    t=[l['p']['m'],l['s3']['l'],l['s1']['l']]
    out=[]
    for x in t:
        for ln in x.split(' | '):
            ln=re.sub(r'\s*\^\S+$','',re.sub(r'^\w+(\.\w+)?(#\w+)?:\s*','',ln.strip()))
            out+=[s.strip() for s in re.findall(r'[^.!?]+[.!?]+',ln) if '___' not in s]
    return out
def keys(l):
    S=sentences(l);out=[]
    for c in l['core']:
        if '___' in c:
            rx=re.compile('^'+'.+'.join(re.escape(p.rstrip('.!? ')) if i==c.count('___') else re.escape(p) for i,p in enumerate(c.split('___')))+r'[.!?]*$',re.I)
            m=next((s for s in S if rx.match(s) and '…' not in s),None)
            c=m or c.replace('___','...').replace('....','...')
        if c not in out:out.append(c)
    if len(out)<2:out+=[s for s in S if s not in out][:2-len(out)]
    return out[:4]
def lesson(b,u,n,l):
    w=[pic(x) for x in l['w'].split(' | ')]
    return dict(code=f'B{b}U{u}L{n}',book=b,unit=u,lesson=n,title=l['t'],folder=f'b{b}u{u}l{n}/',goals=l['go'],key_words=w[:8],key_sentences=keys(l))
cat=json.load(open(os.path.join(R,'books.json'),encoding='utf-8'))
old5=next(x for x in cat['books'] if x['number']==5)
cat['books']=[x for x in cat['books'] if x['number']<5]
page=open(os.path.join(R,'index.html'),encoding='utf-8').read()
i=page.index('<section class="book" id="book5">');u1=re.search(r'<h3 id="b5u1">.*?</div>',page[i:],re.S).group(0)
esc=lambda s:html.escape(s,quote=False);out=[]
for b in (5,6,7,8):
    I=INFO[b];units=[u for u in old5['units'] if u['number']==1] if b==5 else []
    us=sorted(int(k[2]) for k in data if k[0]==str(b));sec=[u1] if b==5 else []
    for u in us:
        U=data[f'{b}_{u}'];units.append(dict(number=u,name=U['name'],label=f"Unit {u} · {U['name']}",lessons=[lesson(b,u,n,l) for n,l in enumerate(U['lessons'],1)]))
        sec.append(f'<h3 id="b{b}u{u}">Unit {u} · {esc(U["name"])}</h3><div class="lessons">\n'+'\n'.join(f'<a href="b{b}u{u}l{n}/">{esc(l["t"])}<span>Book {b} · Unit {u} · Lesson {n}</span></a>' for n,l in enumerate(U['lessons'],1))+'</div>')
    jump=''.join(f'<a href="#b{b}u{x["number"]}">Unit {x["number"]}</a>' for x in units)+(f'<a href="#book{b+1}">Book {b+1} ↓</a>' if b<8 else '')
    out.append(f'<section class="book" id="book{b}"><img src="shared/books/book{b}-cover.jpg" alt="Book {b} cover: {esc(NAMES[b])}">\n<div><span class="tag">Book {b}</span><h2>{esc(NAMES[b])}</h2><p>{I["line"]}</p>\n<div class="jump">{jump}</div></div></section>\n'+'\n'.join(sec))
    cat['books'].append(dict(code=f'B{b}',number=b,name=NAMES[b],level=I['level'],age_range=dict(min=12,max=14),status='complete',cover=f'shared/books/book{b}-cover.jpg',prior_knowledge=I['prior'],placement=I['place'],units=units))
cat['updated']=datetime.date.today().isoformat()
open(os.path.join(R,'index.html'),'w',encoding='utf-8').write(page[:i]+'\n'.join(out)+'</main></body></html>\n')
open(os.path.join(R,'books.json'),'w',encoding='utf-8').write(json.dumps(cat,ensure_ascii=False,indent=2)+'\n')
