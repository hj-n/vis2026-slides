"""Make full-size video slides with unobstructed headings; leave source deck untouched."""
from pathlib import Path
import xml.etree.ElementTree as ET
import json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent;REPO=ROOT.parents[1]
OUT=ROOT/'slides-video';OUT.mkdir(exist_ok=True)
ns={'s':'http://www.w3.org/2000/svg'};ET.register_namespace('',ns['s'])
changes=[]
with sync_playwright() as p:
 b=p.chromium.launch();page=b.new_page(viewport={'width':1920,'height':1080})
 for n,f in enumerate(sorted((REPO/'adapt-er-uist26-svg/slides').glob('*.svg')),1):
  tree=ET.parse(f);root=tree.getroot()
  for el in list(root):
   # Video captions occupy the footer band; retain all substantive slide content.
   if el.tag.endswith('text') and float(el.get('y','0'))>980:root.remove(el)
   elif el.tag.endswith('line') and float(el.get('y1','0'))>=980:root.remove(el)
  target=OUT/f'{n:02}.svg';tree.write(target,encoding='utf-8',xml_declaration=True)
  page.goto(target.as_uri());page.evaluate('document.fonts.ready')
  bounds=page.locator('svg text').evaluate_all('es=>es.map(e=>{let b=e.getBBox();return {text:e.textContent,x:b.x,y:b.y,w:b.width,h:b.height}})')
  texts=root.findall('s:text',ns)
  for el,item in zip(texts,bounds):
   if item['y']<240 and item['y']+item['h']>24 and item['x']+item['w']>1552:
    if el.get('text-anchor')=='end':
     old=el.get('x');el.set('x','1540');changes.append({'slide':n,'text':item['text'],'oldX':old,'videoX':1540})
    else:
     size=float(el.get('font-size'));new=int(size*(1540-item['x'])/item['w']);el.set('font-size',str(new));changes.append({'slide':n,'text':item['text'],'oldSize':size,'videoSize':new})
  tree.write(target,encoding='utf-8',xml_declaration=True);page.reload();page.evaluate('document.fonts.ready');page.screenshot(path=str(OUT/f'{n:02}.png'))
 b.close()
(ROOT/'video-layout.json').write_text(json.dumps({'slideSize':[1920,1080],'speakerRect':[1584,24,312,208],'headingAdjustments':changes},indent=2)+'\n');print(changes)
