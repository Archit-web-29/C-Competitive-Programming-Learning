"""Isolated two-device sync tests using the real account service with a memory store."""
from pathlib import Path
from subprocess import Popen, PIPE
from playwright.sync_api import sync_playwright
import json
import urllib.request
import urllib.error

root = Path(__file__).resolve().parents[1]
base = 'https://architranjan.me/C-Competitive-Programming-Learning/'
proc = Popen(['node',str(root/'tests/service.mjs'),'--browser'],stdout=PIPE,text=True)
port = int(proc.stdout.readline())
errors = []
def route_request(route):
    request = route.request
    if request.url.startswith(base):
        file = request.url[len(base):].split('?')[0] or 'index.html'
        assert file in ['cpp.css','cpp.js','cpp-lessons.js','app.js','study.js','editorials.js','index.html','style.css','roadmap.js','sync.js','summit.png','alpine.webp','fonts/dm-sans.woff2','fonts/newsreader.woff2']
        route.fulfill(path=root/file)
    elif request.url.endswith('/api/account'):
        headers = {'access-control-allow-origin':'https://architranjan.me','access-control-allow-headers':'Content-Type,Authorization'}
        if request.method == 'OPTIONS':
            route.fulfill(status=204,headers=headers)
            return
        req = urllib.request.Request(f'http://127.0.0.1:{port}',data=request.post_data_buffer,headers={'Authorization':request.headers.get('authorization','')})
        try:
            res = urllib.request.urlopen(req)
        except urllib.error.HTTPError as err:
            res = err
        route.fulfill(status=res.code,body=res.read(),content_type='application/json',headers=headers)
    else:
        route.abort()

def device(browser):
    page=browser.new_page(viewport={'width':390,'height':844})
    page.set_default_timeout(6000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',route_request)
    page.goto(base)
    return page

def login(page,register=False):
    page.click('#account')
    if register:
        page.click('#switchMode')
        page.fill('[name=repeat]','browser-test-only')
    page.fill('[name=username]','tester')
    page.fill('[name=password]','browser-test-only')
    page.click('form button')
    page.wait_for_selector('#account:text-is("Account")')

def saved(page):
    page.wait_for_selector('#account:text-is("Account")')

try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        a,b=device(browser),device(browser)
        legacy={'version':1,'light':False,'solved':list(range(1,21)),'saved':[3],'notes':{'2':'old'}}
        a.evaluate('(data)=>localStorage.setItem("ascent.ioi.v1",JSON.stringify(data))',legacy)
        a.reload()
        assert '0 of 500' in a.inner_text('#overall')
        login(a,True)
        a.click('#migration button')
        saved(a)
        assert '20 of 500' in a.inner_text('#overall')
        login(b)
        assert '20 of 500' in b.inner_text('#overall')
        a.click('main [data-save="21"]')
        saved(a)
        b.click('main [data-solve="22"]')
        saved(b)
        b.wait_for_selector('main [data-save="21"][aria-pressed=true]')
        b.click('main [data-detail="21"]')
        b.fill('textarea','my private note')
        saved(b)
        a.reload()
        a.wait_for_selector('main [data-solve="22"][aria-pressed=true]')
        a.click('main [data-detail="21"]')
        assert a.input_value('textarea')=='my private note'
        a.click('[data-close]')
        a.click('#account')
        a.click('#logout')
        a.wait_for_selector('#account:text-is("Sign in")')
        assert '0 of 500' in a.inner_text('#overall')
        assert 'my private note' not in a.evaluate('JSON.stringify([localStorage, sessionStorage])')
        assert not errors,errors
        print('Migration, two-device sync, conflict retry, notes and logout passed')
finally:
    proc.terminate()
    proc.wait()
