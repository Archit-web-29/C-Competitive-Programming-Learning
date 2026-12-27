"""Run with python3 tests/browser.py after installing Playwright and Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json

root = Path(__file__).resolve().parents[1]
url = (root / 'index.html').as_uri()
data = json.loads((root / 'roadmap.js').read_text()[15:-2])
items = [item for phase in data for item in phase['items']]
assert len(data) == 50 and all(len(phase['items']) == 10 for phase in data)
assert len({x['url'] for x in items}) == 500
assert all(x['url'].startswith('https://') and 'atcoder' not in x['url'].lower() and
           x['name'] and x['topics'] and x['brief'] and x['code'] for x in items)
assert items[-1]['url'].endswith('IOI11_ricehub')
print('Catalog OK')

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page()
    page.set_default_timeout(4000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url)
    click = page.click
    text = page.inner_text
    assert '0 of 500' in text('#overall') and 'First wins' in text('h1')
    for i in range(1,21):
        click(f'main [data-solve="{i}"]')
        if i % 10 == 0:
            click('dialog [data-phase]')
    assert '20 of 500' in text('#overall') and 'Strings' in text('h1')
    click('[data-phase="3"]')
    assert 'locked' in text('dialog').lower()
    click('[data-close]')
    click('.hero button')
    assert 'Way Too Long Words' in text('dialog')
    note = '</textarea><img src=x onerror=alert(1)>'
    page.fill('textarea', note)
    click('[data-close]')
    click('[data-save="21"]')
    click('#theme')
    page.reload()
    assert page.locator('html.light').count() == 1
    click('[data-page="Bookmarks"]')
    assert page.locator('.row').count() == 1
    click('[data-detail="21"]')
    assert page.input_value('textarea') == note
    assert not page.locator('dialog img').count()
    click('dialog [data-solve]')
    click('[data-page="Roadmap"]')
    click('[data-filter="Solved"]')
    assert page.locator('main .row').count() == 1
    click('[data-filter="All"]')
    page.select_option('select', 'CSES')
    assert 'Repetitions' in text('main .list')
    page.select_option('select', '')
    click('#search')
    page.fill('dialog input', 'Rice Hub')
    assert not page.locator('#results .row').count()
    page.fill('dialog input', 'Petya')
    assert page.locator('#results .row').count() == 1
    click('[data-close]')
    for i in range(22,31):
        click(f'main [data-solve="{i}"]')
    assert 'unlocked' in text('dialog')
    click('dialog [data-phase="3"]')
    click('main [data-solve="31"]')
    click('[data-phase="2"]')
    click('main [data-solve="30"]')
    assert page.locator('.locked[data-phase="3"]').count()
    click('main [data-solve="30"]')
    click('dialog [data-phase="3"]')
    assert '1 / 10' in text('.summary')
    print('Navigation, notes, theme, filters and unlocking OK')
    click('#settings')
    with page.expect_download() as download:
        click('[data-export]')
    saved = json.loads(download.value.path().read_text())
    assert saved['notes']['21'] == note
    def upload(value):
        page.set_input_files('#backup', {'name':'backup.json','mimeType':'application/json',
                                         'buffer':json.dumps(value).encode()})
    upload({**saved, 'solved':[1,1,501]})
    page.wait_for_selector('dialog[open] >> text=Import failed')
    assert '31 of 500' in text('#overall')
    upload({**saved,'solved':list(range(1,500))})
    click('#restore')
    assert 'Rice Hub' in text('main')
    click('[data-solve="500"]')
    assert '500 problems solved' in text('dialog')
    click('[data-close]')
    click('[data-page="Milestones"]')
    assert page.locator('.card').count()==9
    print('Backup, validation, milestones and finish OK')
    for width in (390,320,768,900,1280):
        page.set_viewport_size({'width':width,'height':780})
        if width<=860:
            click('#menu')
        click('#path [data-phase="2"]')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        click('main [data-detail="21"]')
        assert page.evaluate('document.querySelector("dialog").scrollWidth <= document.querySelector("dialog").clientWidth')
        click('[data-close]')
    assert not errors, errors
    print('Responsive layout OK')
    browser.close()
