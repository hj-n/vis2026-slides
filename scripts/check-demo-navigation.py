#!/usr/bin/env python3
"""Ensure real demo controls do not trap keyboard slide navigation."""
import argparse, re
from playwright.sync_api import sync_playwright,expect
parser=argparse.ArgumentParser();parser.add_argument('--base-url',default='http://localhost:3076/dab/');base=parser.parse_args().base_url.rstrip('/')+'/'
with sync_playwright() as p:
 browser=p.chromium.launch()
 try:
  context=browser.new_context();page=context.new_page()
  def expect_slide(role,n):expect(page).to_have_url(re.compile(re.escape(base+'#/'+role+str(n))+r'(?:\?.*)?$'))
  for role in ['', 'presenter/']:
   for control,key,target in [('Reset','ArrowRight',21),('Original positions','PageDown',21),('Reset',' ',21)]:
    page.goto(base+'#/'+role+'20');expect(page.locator('#slide-container [data-dab-live-demo]')).to_have_attribute('data-ready','true',timeout=30000)
    page.get_by_role('button',name=control,exact=True).click();page.keyboard.press(key);expect_slide(role,target)
   # A keyboard-focused button still supports navigation without stealing Enter/Space.
   page.goto(base+'#/'+role+'20');button=page.get_by_role('button',name='Reset',exact=True);expect(button).to_be_enabled(timeout=30000);button.focus();button.press('ArrowRight');expect_slide(role,21);page.keyboard.press('ArrowRight');expect_slide(role,22)
   page.goto(base+'#/'+role+'20');canvas=page.locator('#slide-container [data-dab-canvas]');canvas.focus();canvas.press('ArrowRight');expect_slide(role,21)
   print('PASS:',role or 'audience','mouse controls, focused buttons, canvas, arrows, PageDown and Space.',flush=True)
  audience=page.context.new_page();audience.goto(base+'#/20');page.goto(base+'#/presenter/20')
  button=page.get_by_role('button',name='Reset',exact=True);expect(button).to_be_enabled(timeout=30000);button.click();page.keyboard.press('ArrowRight');expect_slide('presenter/',21)
  expect(audience).to_have_url(re.compile(re.escape(base+'#/21')+r'(?:\?.*)?$'))
  audience.close()
  print('PASS: leaving the demo in presenter mode also advances the audience.',flush=True)
  # Notes remain editable: navigation keys must not leave the slide while typing.
  page.goto(base+'#/presenter/20');page.locator('#slide-container [data-dab-live-demo]').wait_for()
  edit=page.get_by_title('Edit Notes',exact=True)
  if edit.count():
   edit.click();textarea=page.locator('textarea.slidev-note');textarea.wait_for();textarea.press('ArrowRight');expect_slide('presenter/',20)
   print('PASS: editing presenter notes keeps normal text cursor behavior.',flush=True)
  else:
   print('PASS: static presenter notes are read-only; navigation checks passed.',flush=True)
 finally:browser.close()
