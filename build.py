from pathlib import Path
import json
ROOT=Path(__file__).resolve().parent
levels=['A0','A1','A2','B1','B2','C1','C2']
rows=[]
for line in (ROOT/'data/lessons.txt').read_text(encoding='utf-8').splitlines():
    level,title,thai,body,vocab,e1,t1,e2,t2,q1,q2,task,model,rubric=line.split('|')
    words=[dict(zip(('en','th'),v.split('=',1))) for v in vocab.split(';')]
    questions=[]
    for q in (q1,q2):
        prompt,a,b,c,why=q.split('~')
        questions.append(dict(prompt=prompt,options=[a,b,c],answer=a,why=why))
    questions.append(dict(prompt=f'คำว่า “{words[0]["en"]}” หมายถึงอะไร?',options=[w['th'] for w in words],answer=words[0]['th'],why=f'{words[0]["en"]} = {words[0]["th"]}'))
    rows.append(dict(id=f'{level}-{sum(x["level"]==level for x in rows)+1:02}',level=level,title=title,thai=thai,body=body,vocab=words,examples=[dict(en=e1,th=t1),dict(en=e2,th=t2)],questions=questions,task=task,model=model,rubric=rubric.split(';')))
for i,row in enumerate(rows):
    a=row['examples'][1]['en']
    row['questions'].append(dict(prompt='ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)',audio=a,options=[a,row['examples'][0]['en'],rows[(i+1)%len(rows)]['examples'][1]['en']],answer=a,why=row['examples'][1]['th']))
assert len(rows)==42 and all(sum(r['level']==l for r in rows)==6 for l in levels)
assert all(len(q['options'])==len(set(q['options'])) and q['answer'] in q['options'] for r in rows for q in r['questions'])
(ROOT/'data/course.js').write_text('window.COURSE = '+json.dumps(rows,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print(f'Built {len(rows)} lessons / {sum(len(r["questions"]) for r in rows)} questions')
