#!/usr/bin/env python3
"""Check presenter cursor settings and audience fullscreen visibility."""
import argparse
from playwright.sync_api import sync_playwright, expect
args=argparse.ArgumentParser();args.add_argument('--base-url',default='http://localhost:3076/dab/');base=args.parse_args().base_url.rstrip('/')+'/'
with sync_playwright() as p:
 b=p.chromium.launch(); c=b.new_context(); a=c.new_page(); s=c.new_page()
 a.goto(base+'#/2');s.goto(base+'#/presenter/2')
 expect(s.get_by_role('button',name='Hide presenter cursor',exact=True)).to_be_visible(timeout=30000)
 s.locator('#slide-container').wait_for(); cur=a.locator('[data-presentation-cursor]')
 def move():
  s.bring_to_front(); r=s.locator('#slide-container').bounding_box();s.mouse.move(r['x']+r['width']*.4,r['y']+r['height']*.3);expect(cur).to_be_visible()
 move();print('PASS cursor visible')
 a.evaluate("localStorage.setItem('slidev-presenter-cursor','false')")
 move();print('PASS other window storage does not disable active cursor')
 s.evaluate("document.querySelector('#slide-container').style.cursor='none'")
 move();print('PASS native cursor hiding does not hide shared pointer')
 a.evaluate("document.documentElement.requestFullscreen()")
 a.wait_for_function('!!document.fullscreenElement');move()
 assert a.evaluate("document.fullscreenElement.contains(document.querySelector('[data-presentation-cursor]'))")
 print('PASS shared cursor inside fullscreen subtree')
 s.get_by_role('button',name='Hide presenter cursor',exact=True).click()
 r=s.locator('#slide-container').bounding_box();s.mouse.move(r['x']+r['width']*.5,r['y']+r['height']*.4);expect(cur).to_be_hidden()
 s.get_by_role('button',name='Show presenter cursor',exact=True).click();move();print('PASS actual presenter toggle respected')
 b.close()
