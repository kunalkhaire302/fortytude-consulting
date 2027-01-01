"""Capture the static site with Python Playwright and installed Chrome."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
base=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4173'
out=Path('deliverables/screenshots')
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
            if not path:page.screenshot(path=f'.qa/{name}.png')
            page.screenshot(path=out/f'{path or "home"}-{name}.png',full_page=True)
        page.close()
    browser.close()
