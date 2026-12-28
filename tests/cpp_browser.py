"""Run with Python Playwright and Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page()
    page.set_default_timeout(4000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url)
    page.evaluate('openCpp(1)')
    assert not page.locator('#cppGuide').count()
    page.click('main .cppLink')
    assert page.inner_text('#cppTitle') == 'Read and print'
    page.click('#cppForward')
    assert 'cin' in page.inner_text('[data-line][aria-pressed=true]')
    page.click('#cppBack')
    assert 'int' in page.inner_text('[data-line][aria-pressed=true]')
    page.click('[data-choice]:text-is("57")')
    assert 'Try again' in page.inner_text('#cppResult')
    page.click('[data-choice]:text-is("12")')
    assert 'Correct' in page.inner_text('#cppResult')
    page.click('#cppNext')
    page.click('[data-lesson="0"]')
    assert 'Correct' in page.inner_text('#cppResult')
    page.keyboard.press('Escape')
    page.wait_for_selector('#cppGuide',state='detached')
    assert page.evaluate("document.activeElement.matches('.cppLink')")
    page.click('.hero button')
    page.fill('textarea','Keep my note')
    page.select_option('#language',label='Java')
    page.click('.problem .cppLink')
    page.click('#cppGuide summary')
    assert 'int main()' in page.inner_text('#cppGuide code')
    page.keyboard.press('Control+k')
    page.click('[data-lesson="3"]')
    page.click('#cppNext')
    assert page.input_value('textarea') == 'Keep my note'
    assert page.inner_text('#language option:checked') == 'Java'
    page.click('[data-close]')
    assert '0 of 500' in page.inner_text('#overall')
    page.evaluate('account={admin:true,busy:true};render()')
    for width in (320, 1280):
        page.set_viewport_size({'width':width,'height':750})
        page.click('#theme')
        page.evaluate("""async () => {
          await document.fonts.ready;
          for(const [i,path] of cppPaths.entries()){
            openCpp(i);
            const g=document.querySelector('#cppGuide');
            for(const [j,key] of path.entries()){
              g.querySelectorAll('[data-lesson]')[j].click();
              g.querySelector('details').open=true;
              if(g.scrollWidth>g.clientWidth || g.querySelector('h2').textContent!==cppLessons[key].title)
                  throw Error('Lesson '+key);
              for(const [k,b] of [...g.querySelectorAll('[data-line]')].entries()){
                b.click();
                if(g.querySelector('#cppNote').textContent!==cppLessons[key].lines[k][1]) throw Error(key);
              }
            }
            g.close();
            await new Promise(resolve=>g.addEventListener('close',resolve,{once:true}));
          }
        }""")
    assert not errors, errors
    print('C++ guide, phase locks, nested dialog, quizzes and all phase layouts passed')
    browser.close()
