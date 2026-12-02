from pathlib import Path
import re,json,difflib,textwrap
ROOT=Path(__file__).resolve().parent;REPO=ROOT.parents[1]
raw=json.loads((ROOT/'transcript.raw.json').read_text())
words=[w for s in raw['segments'] for w in s.get('words',[]) if w['word'].strip()]
# Keep spoken wording; normalize only paper/model names, not the supplied notes.
for w in words:
 w['word']=re.sub(r'Adapt[- ]?ER', 'Adapt-ER',w['word'],flags=re.I)
# Retain source coordinates for traceability.
(ROOT/'transcript.words.json').write_text(json.dumps(words,ensure_ascii=False,indent=2))
(ROOT/'transcript.txt').write_text('\n'.join(f"[{s['start']:.2f}–{s['end']:.2f}] {s['text'].strip()}" for s in raw['segments'])+'\n')
normalize=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
notes=re.findall(r'<AdaptErSlide\b[^>]+/>\s*<!--\n(.*?)\n-->',(REPO/'decks/adapt-er/slides.md').read_text(),re.S)
expected=[];slide_ids=[];first=[]
for n,note in enumerate(notes,1):
 note=re.sub(r'^\d+:\d+–\d+:\d+ · \d+ seconds\n\n','',note);note=re.sub(r'\n\nSource: [^\n]*$','',note)
 tokens=[normalize(w) for w in note.split() if normalize(w)]
 first.append(len(expected));expected+=tokens;slide_ids += [n]*len(tokens)
actual=[normalize(w['word']) for w in words]
matcher=difflib.SequenceMatcher(None,expected,actual,autojunk=False)
aligned={a+i:b+i for a,b,size in matcher.get_matching_blocks() for i in range(size)}
proposed=[]
for n,idx in enumerate(first,1):
 hits=[(a,b) for a,b in aligned.items() if idx<=a<idx+20]
 if hits:
  a,b=min(hits);t=words[max(0,b-(a-idx))]['start']
 else:t=0
 proposed.append({'slide':n,'sourceStart':t})
(ROOT/'alignment.proposed.json').write_text(json.dumps(proposed,indent=2)+'\n')
print(json.dumps(proposed,indent=2))
