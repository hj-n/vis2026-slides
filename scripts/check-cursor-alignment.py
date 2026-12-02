#!/usr/bin/env python3
"""Verify slide coordinates across presenter panes and audience letterboxing."""
import argparse
from playwright.sync_api import sync_playwright, expect
args=argparse.ArgumentParser();args.add_argument('--base-url',default='http://localhost:3076/dab/');base=args.parse_args().base_url.rstrip('/')+'/'
with sync_playwright() as p:
 b=p.chromium.launch();c=b.new_context();a=c.new_page();s=c.new_page()
 a.goto(base+'#/2');s.goto(base+'#/presenter/2')
 s.locator('#slide-content').wait_for();a.locator('#slide-content').wait_for()
 cur=a.locator('[data-presentation-cursor]')
 for aw,ah,pw,ph in [(1440,810,1280,960),(1000,1000,1600,900),(1920,1080,1100,1200)]:
  a.set_viewport_size({'width':aw,'height':ah});s.set_viewport_size({'width':pw,'height':ph});s.wait_for_timeout(400)
  for x,y in [(.15,.2),(.5,.5),(.85,.8)]:
   r=s.locator('#slide-content').bounding_box();t=a.locator('#slide-content').bounding_box()
   s.mouse.move(r['x']+x*r['width'],r['y']+y*r['height']);expect(cur).to_be_visible();s.wait_for_timeout(70)
   pos=cur.evaluate('(e)=>({x:parseFloat(e.style.left),y:parseFloat(e.style.top)})')
   assert abs(pos['x']-(t['x']+x*t['width']))<1,(pos,t,x,y)
   assert abs(pos['y']-(t['y']+y*t['height']))<1,(pos,t,x,y)
  print('PASS slide coordinate alignment',aw,ah,pw,ph)
 b.close()
