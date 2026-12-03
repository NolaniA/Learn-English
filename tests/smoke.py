"""Optional end-to-end test; requires playwright and Chromium."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as p:
        args={'headless':True,'args':['--no-sandbox']}
        if os.getenv('CHROMIUM_PATH'): args['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**args)
        page=browser.new_page()
        errors=[]
        page.on('pageerror',lambda err: errors.append(str(err)))
        page.goto(f'http://127.0.0.1:{server.server_port}')
        assert page.locator('.stat').first.inner_text().find('0/42')>=0
        assert page.evaluate('COURSE.length')==42
        assert page.evaluate('COURSE.reduce((n,l)=>n+l.questions.length,0)')==168
        page.locator('main [data-lesson="A0-01"]').click()
        page.locator('[data-step="1"]').click()
        page.locator('[data-step="2"]').click()
        for i in range(4):
            answer=page.evaluate(f'COURSE[0].questions[{i}].answer')
            page.get_by_role('button',name=answer,exact=True).click()
            assert 'ถูกต้อง' in page.locator('#feedback').inner_text()
            page.locator('#nextq').click()
        assert '100%' in page.locator('main h2').inner_text()
        page.locator('[data-step="3"]').click()
        page.locator('#draft').fill('My name is Ben. B-E-N.')
        for check in page.locator('[data-check]').all(): check.check()
        page.locator('[data-complete]').click()
        page.locator('[data-home]').click()
        assert '1/42' in page.locator('.stat').first.inner_text()
        page.reload()
        assert '1/42' in page.locator('.stat').first.inner_text()
        with page.expect_download() as dl: page.locator('#export').click()
        assert dl.value.suggested_filename.endswith('.json')
        assert not errors, errors
        browser.close()
        print('PASS: curriculum, quiz, feedback, completion, persistence after reload, export')
finally:
    server.shutdown()
