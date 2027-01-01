"""Capture the static site with Python Playwright and installed Chrome."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
base=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4173'
base=base.rstrip('/')
out=Path('deliverables/after')
states=out.parent/'interactions'
phones=out.parent/'mobile'
for folder in [states,phones,Path('.qa')]:
    folder.mkdir(exist_ok=True,parents=True)
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for name,width,height in [('desktop',1440,900),('mobile',390,844),('tablet',768,1024)]:
        page=browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce')
        for path in ['','agent-harnesses','capabilities','approach','contact']:
            if 'quick' in sys.argv and path:continue
            response=page.goto(base+'/'+(path+'/' if path else ''),wait_until='networkidle')
            assert response.ok,(response.url,response.status)
            page.evaluate('document.fonts.ready')
            route=path or 'home'
            if not path and name=='desktop':
                page.screenshot(path=out/'hero.png')
            page.screenshot(path=out/f'{route}-{name}.png',full_page=True)
            if name=='mobile':
                page.screenshot(path=phones/f'{route}.png')
                if not path:
                    page.locator('.toggle').click()
                    page.screenshot(path=states/'menu.png')
                elif path=='contact':
                    page.get_by_text('Preview inquiry').click()
                    page.locator('#category-error').wait_for()
                    page.locator('form').evaluate("el=>el.scrollIntoView({block:'start'})")
                    page.screenshot(path=states/'validation.png')
                    page.locator('#category').select_option(label='Custom software development')
                    page.locator('#description').fill('Schedule two service visits without double booking a technician.')
                    page.locator('#name').fill('Alex Example')
                    page.locator('#email').fill('alex@example.org')
                    page.get_by_text('Preview inquiry').click()
                    page.locator('.brief').wait_for()
                    page.locator('.brief').evaluate("el=>el.scrollIntoView({block:'center'})")
                    page.screenshot(path=states/'preview.png')
            if name!='desktop':continue
            if not path:
                page.locator('.stop button').nth(1).click()
                page.screenshot(path=states/'crossing.png')
                for index,stage in enumerate(['objective','plan','tools','memory','policy','draft','review']):
                    page.locator('.track label').nth(index).click()
                    page.locator('.studio').evaluate("el=>el.scrollIntoView({block:'center'})")
                    page.locator('.studio').screenshot(path=states/f'{index+1}-{stage}.png')
            elif path=='agent-harnesses':
                page.locator('.network label').nth(4).click()
                page.get_by_text('Technical notes').click()
                page.locator('.architecture').screenshot(path=states/'architecture.png')
            elif path=='capabilities':
                for i,option in enumerate(page.locator('.index a').all()):
                    option.click()
                    page.wait_for_function("() => document.querySelector('.serviceView h2').textContent === new URLSearchParams(location.search).get('service') || !location.search")
                    page.locator('.serviceView').screenshot(path=states/f'service-{i+1}.png')
            elif path=='approach':
                page.locator('.phaseNav a').nth(3).click()
                page.locator('.phaseText h2').get_by_text('Validate').wait_for()
                page.locator('.processGrid').screenshot(path=states/'validation-phase.png')
        page.close()
    browser.close()
