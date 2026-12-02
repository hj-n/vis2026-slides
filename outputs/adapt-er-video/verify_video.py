from pathlib import Path
import subprocess,json,re
from PIL import Image,ImageDraw
import numpy as np,imageio_ffmpeg
ROOT=Path(__file__).resolve().parent;REPO=ROOT.parents[1];ff=imageio_ffmpeg.get_ffmpeg_exe();video=ROOT/'Adapt-ER-UIST2026-v2.mp4';timeline=json.loads((ROOT/'timeline.json').read_text())
qa={'expectedDuration':timeline['duration'],'slides':[]}
imgs=[]
for d in timeline['slides']:
 t=d['start']+1.5;p=ROOT/f'qa-slide-{d["slide"]:02}.png'
 subprocess.run([ff,'-y','-ss',str(t),'-i',str(video),'-frames:v','1',str(p)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True)
 img=Image.open(p).convert('RGB');assert img.size==(1920,1080)
 expected=Image.open(ROOT/'slides-video'/f'{d["slide"]:02}.png').convert('RGB')
 actual=np.asarray(img).astype(float)[:970].copy();reference=np.asarray(expected).astype(float)[:970].copy()
 actual[24:232,1584:1896]=0;reference[24:232,1584:1896]=0
 delta=float(np.mean(np.abs(actual-reference)))
 assert delta<5,(d,delta)
 assert np.asarray(img.crop((1584,24,1896,232))).std()>15
 qa['slides'].append({'slide':d['slide'],'timestamp':t,'imageMeanAbsoluteError':round(delta,3),'cameraVisible':True})
 imgs.append(img.resize((480,270)))
sheet=Image.new('RGB',(480*4,294*4),'#e8ebed');draw=ImageDraw.Draw(sheet)
for i,img in enumerate(imgs):x=i%4*480;y=i//4*294;sheet.paste(img,(x,y));draw.text((x+8,y+274),f'Slide {i+1:02}',fill='black')
sheet.save(ROOT/'contact-sheet-v2.png')
info=subprocess.run([ff,'-i',str(video)],capture_output=True,text=True).stderr
qa['mediaInfo']=info[info.find('Input #0'):];assert '1920x1080' in info and 'Audio: aac' in info
subprocess.run([ff,'-v','error','-i',str(video),'-f','null','-'],stdout=subprocess.DEVNULL,stderr=open(ROOT/'decode-check.log','w'),check=True)
assert not (ROOT/'decode-check.log').read_text().strip()
qa['fullDecode']='passed';(ROOT/'qa-v2.json').write_text(json.dumps(qa,indent=2)+'\n');print(json.dumps(qa,indent=2))
