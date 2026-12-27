"""Check study content, phase boundaries, locks and both responsive themes."""
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    assert page.locator('#path .locked').count() == 49
    page.click('.hero button')
    assert page.locator('#editorial').count() == 0
    assert page.locator('#language option').all_text_contents() == [
        'C++','Python','Java','Rust','C','C#','JavaScript','Kotlin']
    page.select_option('#language',label='Rust')
    page.click('[data-close]')
    page.click('main [data-detail="2"]')
    assert page.locator('#language').input_value() == '3'
    page.click('[data-close]')
    page.evaluate("""() => {
      account={admin:true,busy:true};
      render();
      if (Object.keys(editorials).length!==90) throw Error('Editorial count');
      for (const p of problems) {
        const html = document.createElement('div');
        html.innerHTML=studyTools(p);
        const lesson=html.querySelector('details');
        if (!!lesson !== (p.id>=11 && p.id<=100) || lesson?.open) throw Error('Reveal '+p.id);
        if (lesson && (!lesson.querySelector('.cost') || lesson.innerText.includes('undefined')))
          throw Error('Editorial '+p.id);
        if (!!html.querySelector('#language') !== (p.id<=100)) throw Error('Language '+p.id);
        if(p.id<=100){
          detail(p);
          for (let i=0; i<8; i++) {
            const select=document.querySelector('#language');
            select.value=String(i);
            select.onchange();
            if(!document.querySelector('#exampleCode').textContent || !document.querySelector('#support').textContent)
              throw Error('Missing snippet '+p.id);
          }
        }
      }
      dialog.close();
    }""")
    assert page.locator('#path .locked').count()==0
    # Continue layout checks as a guest without starting a cloud session.
    page.evaluate("()=>{account=null;state.solved=problems.slice(0,-1).map(p=>p.id);render()}")
    for width in (320,390,600,768,860,900,1024,1440):
        page.set_viewport_size({'width':width,'height':800})
        for index in (0,2,6,9,14,36,49):
            page.evaluate("i=>navigate('Roadmap',i)", index)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), (width,index)
        page.evaluate("()=>navigate('Roadmap',1)")
        page.click('main [data-detail="11"]')
        page.click('#editorial summary')
        assert 'last digit' in page.inner_text('#editorial')
        assert page.evaluate('dialog.scrollWidth<=dialog.clientWidth'),width
        page.click('[data-close]')
        page.click('#theme')
    assert not errors, errors
    print("500 problems, 90 editorials, 800 language views, 8 responsive widths passed")
    browser.close()
