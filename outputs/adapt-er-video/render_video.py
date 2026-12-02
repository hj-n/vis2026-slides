"""Render the current Slidev SVG previews with a continuous upper-right speaker video."""
from pathlib import Path
import json,subprocess,imageio_ffmpeg
ROOT=Path(__file__).resolve().parent
REPO=ROOT.parents[1]
SOURCE=Path('/Users/hj/Pictures/Photo Booth Library/Pictures/Movie on 11-2-26 at 10.57 AM.mov')
FF=imageio_ffmpeg.get_ffmpeg_exe()
def render(preview=False):
 timeline=json.loads((ROOT/'timeline.json').read_text())
 concat=[]
 for i,d in enumerate(timeline['slides']):
  image=ROOT/'slides-video'/f'{d["slide"]:02}.png'
  end=timeline['slides'][i+1]['start'] if i+1<len(timeline['slides']) else timeline['duration']
  concat.extend([f"file '{image}'",f'duration {end-d["start"]:.3f}'])
 concat.append(f"file '{image}'")
 (ROOT/'slides.ffconcat').write_text('\n'.join(concat)+'\n')
 filt="[0:v]fps=30,scale=1920:1080[slides];[1:v]scale=312:208,setsar=1[speaker];[slides][speaker]overlay=1584:24:shortest=1,ass='"+str(ROOT/'captions.ass')+"'[out]"
 cmd=[FF,'-y','-f','concat','-safe','0','-i',str(ROOT/'slides.ffconcat'),'-ss',str(timeline['sourceIn']),'-i',str(SOURCE),'-filter_complex',filt,'-map','[out]','-map','1:a:0','-t',str(12 if preview else timeline['duration']),'-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(ROOT/('preview.mp4' if preview else 'Adapt-ER-UIST2026-v2.mp4'))]
 with (ROOT/'render.log').open('w') as log:subprocess.run(cmd,stderr=log,stdout=log,check=True)
if __name__=='__main__':
 import sys
 render('--preview' in sys.argv)
