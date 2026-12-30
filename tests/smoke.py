"""Optional UI checks with Playwright and local Chromium. Run after build.py."""
from pathlib import Path
import os
import shutil
import sys
from playwright.sync_api import sync_playwright

html = Path(sys.argv[1] if len(sys.argv)>1 else 'Shisho.html').resolve(strict=True)
errors, requests = [], []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width":1280, "height":860})
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("request", lambda r: requests.append(r.url))
    page.set_default_timeout(2500)
    page.goto(html.as_uri())
    def check_screen(name):
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), name
        if folder:=os.environ.get('SHISHO_SNAPSHOTS'):
            page.screenshot(path=str(Path(folder)/(name+'.png')),full_page=True)
    def click(*ids):
        for action in ids:
            page.locator('[data-action="'+action+'"]').first.click()
        assert not errors,errors
    def shows(text):
        assert text in page.locator('main').inner_text(),text
    shows('seven')
    check_screen('first')
    click('n3','n4')
    shows('без подсказки')
    click('reset','n7','n3')
    shows('eight')
    click('n2','n6')
    shows('после перевода')
    click('reset','skip','skip')
    check_screen('hint')
    click('n0','transfer','skip')
    shows('Пропуск')
    for mode, keyword in [('child','offline activity'),('adult','platform engineer')]:
        click(mode,'prompt')
        assert keyword in page.locator('#promptText').input_value()
        click('close')
    for i in range(3):
        for j in range(2):
            click('reset','open')
            if i==0 and j==0:check_screen('launch')
            click('pick'+str(i),'open','pick'+str(j),'transfer','rubric')
            page.locator('input').first.check()
            click('finish')
            shows('1 из 4')
    for width in [320,390,768,900]:
        page.set_viewport_size({'width':width,'height':845})
        click('child')
        check_screen('child'+str(width))
        click('skip','skip')
        check_screen('help'+str(width))
        click('adult','open')
        check_screen('adult'+str(width))
        click('pick1','open','pick1','transfer','rubric','finish')
        shows('0 из 4')
        check_screen('end'+str(width))
    assert requests == [html.as_uri()],requests
    browser.close()
    print('Browser smoke tests passed. No external requests.')
