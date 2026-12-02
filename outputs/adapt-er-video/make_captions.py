from pathlib import Path
import json,re,difflib,textwrap
from PIL import ImageFont
caption_font=ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf",38)
ROOT=Path(__file__).resolve().parent
raw=json.loads((ROOT/'transcript.raw.json').read_text())
sourceIn=1.0;sourceOut=512.0
starts=[sourceIn,34.0,63.7,96.2,137.4,196.15,231.55,282.2,330.7,358.45,405.75,432.5,469.6]
timeline={'sourceIn':sourceIn,'sourceOut':sourceOut,'duration':sourceOut-sourceIn,'slides':[{'slide':n+1,'start':round(t-sourceIn,3),'sourceStart':t} for n,t in enumerate(starts)]}
(ROOT/'timeline.json').write_text(json.dumps(timeline,indent=2)+'\n')
replace={'Adapt Year':'Adapt-ER','AdaptEar':'Adapt-ER','Adapt Year system, re-rises':'Adapt-ER system rewrites','relational here':'rationale here','combined can be gathered':'convened can become gathered','GPT-4-3.4.1':'GPT-4.1','GPT 4.1':'GPT-4.1','the kip and simplify':'the Keep and Simplify','The model realized':'The model rewrites','less open':'less often','discriminately':'descriptively','this research shows':'this result shows','vocabulary profiled useful later':'vocabulary profile used for later','model to adopt':'model to adapt'}
words=[];clean=[]
norm=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
for seg in raw['segments']:
 txt=seg['text'].strip()
 if not txt:continue
 for a,b in replace.items():txt=txt.replace(a,b)
 txt=txt.replace('re-rises its text','rewrites its text')
 if seg['id']==0:txt=txt.replace('Hyeon Jeon. ','',1)
 txt=txt.replace('thanks you for','thank you for')
 old=seg['words'];new=txt.split();matched={}
 for a,b,size in difflib.SequenceMatcher(None,[norm(w['word']) for w in old],[norm(w) for w in new],autojunk=False).get_matching_blocks():
  for k in range(size):matched[b+k]=old[a+k]
 for j,tok in enumerate(new):
  if j in matched:st,en=matched[j]['start'],matched[j]['end']
  else:
   prev=max([k for k in matched if k<j],default=-1);nxt=min([k for k in matched if k>j],default=len(new));lo=matched[prev]['end'] if prev>=0 else seg['start'];hi=matched[nxt]['start'] if nxt<len(new) else seg['end'];step=max(0,hi-lo)/(nxt-prev)
   st=lo+(j-prev-1)*step;en=st+step
  words.append({'word':tok,'start':max(0,st-sourceIn),'end':max(0,en-sourceIn)})
 clean.append(f"[{seg['start']:.2f}–{seg['end']:.2f}] {txt}")
(ROOT/'transcript.corrected.txt').write_text('\n'.join(clean)+'\n')
cues=[];pending=[]
for w in words:
 if pending and (caption_font.getlength(' '.join([x['word'] for x in pending]+[w['word']]))>1440 or w['end']-pending[0]['start']>5.2 or w['start']-pending[-1]['end']>0.7):
  cues.append(pending);pending=[]
 pending.append(w)
 if len(pending)>=5 and re.search(r'[.!?;]$',w['word']):cues.append(pending);pending=[]
if pending:cues.append(pending)
def stamp(sec,srt=False):
 h=int(sec//3600);m=int(sec//60%60);s=sec%60
 return f'{h:02}:{m:02}:{s:06.3f}'.replace('.',',') if srt else f'{h}:{m:02}:{s:05.2f}'
srt=[];ass=['[Script Info]','ScriptType: v4.00+','PlayResX: 1920','PlayResY: 1080','WrapStyle: 2','','[V4+ Styles]','Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding','Style: Default,Arial,38,&H00FFFFFF,&H00FFFFFF,&H60000000,&H60000000,0,0,0,0,100,100,0,0,3,9,0,2,180,180,32,1','','[Events]','Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
for i,c in enumerate(cues):
 start=c[0]['start'];nxt=cues[i+1][0]['start'] if i+1<len(cues) else timeline['duration'];end=min(nxt-.03,max(c[-1]['end']+.10,start+0.85),timeline['duration']);text=' '.join(w['word'] for w in c)
 if end<=start:continue
 assert caption_font.getlength(text)<=1440,text
 srt.append(f'{len(srt)+1}\n{stamp(start,True)} --> {stamp(end,True)}\n{text}\n')
 ass.append(f'Dialogue: 0,{stamp(start)},{stamp(end)},Default,,0,0,0,,'+text.replace('\n',r'\N'))
(ROOT/'captions.srt').write_text('\n'.join(srt));(ROOT/'captions.ass').write_text('\n'.join(ass)+'\n')
print('Captions:',len(srt),'Duration:',timeline['duration'])
