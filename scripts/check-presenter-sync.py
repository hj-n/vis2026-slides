#!/usr/bin/env python3
"""Exercise real mouse interactions in separate presenter and audience pages."""
import argparse, math, re
from playwright.sync_api import sync_playwright, expect
args=argparse.ArgumentParser();args.add_argument('--base-url',default='http://localhost:3045/dab/');args.add_argument('--isolated-audience',action='store_true');opts=args.parse_args();base=opts.base_url.rstrip('/')+'/'
with sync_playwright() as p:
 browser=p.chromium.launch()
 context=browser.new_context()
 audience_context=browser.new_context() if opts.isolated_audience else context
 try:
  audience=audience_context.new_page();audience.set_viewport_size({'width':1440,'height':810})
  presenter=context.new_page();presenter.set_viewport_size({'width':1280,'height':960})
  errors=[]
  for page in (audience,presenter):page.on('pageerror',lambda e:errors.append(str(e)))
  def open_pair(slide):
   audience.goto(base+f'#/{slide}')
   presenter.goto(base+f'#/presenter/{slide}')
   presenter.bring_to_front()
  def pointer_at(locator,x,y):
   box=locator.bounding_box();return box['x']+x*box['width'],box['y']+y*box['height']
  def move(locator,x,y):presenter.mouse.move(*pointer_at(locator,x,y))
  open_pair(8)
  brush=presenter.locator('#slide-container [data-housing-brush="map"]');brush.wait_for()
  expect(presenter.locator('[data-presentation-cursor]')).to_have_count(1)
  move(brush,.28,.3);presenter.mouse.down();presenter.mouse.move(*pointer_at(brush,.8,.84),steps=12);presenter.mouse.up()
  p_scene=presenter.locator('#slide-container [data-housing-scene]');a_scene=audience.locator('#slide-container [data-housing-scene]')
  ids=p_scene.get_attribute('data-selected-ids');assert ids
  expect(a_scene).to_have_attribute('data-selected-ids',ids)
  print('PASS: linked brushing and all histogram selections synchronize.',flush=True)
  selection=presenter.locator('#slide-container [data-housing-selection]');selection.hover()
  cur=audience.locator('[data-presentation-cursor]');expect(cur).to_have_attribute('data-shape','move');expect(cur).to_be_visible()
  p_rect=presenter.locator('#slide-content').bounding_box();a_rect=audience.locator('#slide-content').bounding_box();s=selection.bounding_box();c=cur.bounding_box()
  x=(s['x']+s['width']/2-p_rect['x'])/p_rect['width'];y=(s['y']+s['height']/2-p_rect['y'])/p_rect['height']
  assert abs(c['x']+26*16/36-(a_rect['x']+x*a_rect['width']))<3
  assert abs(c['y']+28*16/36-(a_rect['y']+y*a_rect['height']))<3
  print('PASS: move cursor shape and position match across unequal window sizes.',flush=True)
  move(brush,.7,.7);presenter.mouse.dblclick(*pointer_at(brush,.7,.7));expect(a_scene).to_have_attribute('data-selected-ids','')
  open_pair(20)
  demo=presenter.locator('#slide-container [data-dab-live-demo]');expect(demo).to_have_attribute('data-ready','true',timeout=30000)
  p_canvas=presenter.locator('#slide-container [data-dab-canvas]');a_canvas=audience.locator('#slide-container [data-dab-canvas]')
  x=46+(-122.25+125)*58;y=30+(math.log(math.tan(math.pi/4+42.5*math.pi/360))-math.log(math.tan(math.pi/4+37.8*math.pi/360)))*3323
  move(p_canvas,x/720,y/780)
  expect(cur).to_have_attribute('data-shape','crosshair');expect(a_canvas).to_have_attribute('data-synced-from-presenter','true',timeout=15000)
  expect(p_canvas).to_have_attribute('data-relocated-count',re.compile('[1-9][0-9]*'),timeout=15000)
  expect(a_canvas).to_have_attribute('data-relocated-count',re.compile('[1-9][0-9]*'))
  presenter.mouse.wheel(450,450)
  expect(a_canvas).to_have_attribute('data-painter-radius',p_canvas.get_attribute('data-painter-radius'))
  presenter.mouse.down();presenter.mouse.move(*pointer_at(p_canvas,(x+30)/720,(y+25)/780),steps=12);presenter.mouse.up()
  expect(demo).not_to_have_attribute('data-selected-ids','')
  selected=demo.get_attribute('data-selected-ids');a_demo=audience.locator('#slide-container [data-dab-live-demo]');expect(a_demo).to_have_attribute('data-selected-ids',selected,timeout=15000)
  print('PASS: live relocation, painter size, brush selection and crosshair synchronize.',flush=True)
  original=presenter.get_by_role('button',name='Original positions',exact=True);original.hover();expect(cur).to_have_attribute('data-shape','pointer');original.click()
  expect(a_demo).to_have_attribute('data-position-view','original')
  assert p_canvas.evaluate('(e)=>e.toDataURL()') == a_canvas.evaluate('(e)=>e.toDataURL()'), 'Audience canvas pixels differ in Original positions view'
  print('PASS: presenter and audience canvas pixels are identical.',flush=True)
  presenter.get_by_role('button',name='New brush',exact=True).click()
  expect(audience.locator('#slide-container [data-brush-legend-id="1"]')).to_be_visible()
  late=audience_context.new_page();late.set_viewport_size({'width':1024,'height':768});late.goto(base+'#/20');expect(late.locator('#slide-container [data-brush-legend-id="1"]')).to_be_visible(timeout=30000)
  expect(late.locator('#slide-container [data-dab-live-demo]')).to_have_attribute('data-selected-ids',selected)
  print('PASS: New brush, Original positions, and a late-opening audience receive the current state.',flush=True)
  presenter.bring_to_front();presenter.get_by_role('button',name='Reset',exact=True).click();expect(a_demo).to_have_attribute('data-selected-ids','');expect(late.locator('#slide-container [data-dab-live-demo]')).to_have_attribute('data-selected-ids','')
  open_pair(18)
  p_replay=presenter.locator('#slide-container [data-mnist-replay]');a_replay=audience.locator('#slide-container [data-mnist-replay]')
  expect(presenter.locator('#slide-container [data-mnist-study]')).to_have_attribute('data-ready','true',timeout=30000)
  expect(audience.locator('#slide-container [data-mnist-study]')).to_have_attribute('data-ready','true',timeout=30000)
  expect(p_replay).to_have_attribute('data-replay-time',re.compile('[1-9][0-9]*'))
  expect(a_replay).to_have_attribute('data-replay-start',p_replay.get_attribute('data-replay-start'))
  # The two RAF loops draw the same shared wall-clock time, within a frame.
  p_time=int(p_replay.get_attribute('data-replay-time'));a_time=int(a_replay.get_attribute('data-replay-time'))
  assert abs(p_time-a_time)<150,(p_time,a_time)
  print('PASS: automatic MNIST replay shares its playback clock.',flush=True)
  assert not [e for e in errors if 'Wake Lock' not in e],errors
  print('PASS: Reset synchronizes; no application errors.',flush=True)
 finally:
  context.close();browser.close()
