"""Anonymous browser smoke check for the submitted website and repository."""
from playwright.sync_api import sync_playwright
import sys
site=sys.argv[1] if len(sys.argv)>1 else 'https://fortytude-consulting.vercel.app'
repo='https://github.com/kunalkhaire302/fortytude-consulting'
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome', headless=True)
    ctx=browser.new_context()
    page=ctx.new_page()
    errors=[]
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    for path in ['/','/agent-harnesses/','/capabilities/','/approach/','/contact/']:
        r=page.goto(site+path,wait_until='networkidle')
        assert r.ok and page.url.rstrip('/')==site+path.rstrip('/'),(page.url,r.status)
        print(r.status,page.url,page.title(),page.locator('link[rel=canonical]').get_attribute('href'),flush=True)
        assert page.locator('link[rel=canonical]').get_attribute('href').rstrip('/')==(site+path).rstrip('/')
        assert 'Fortytude' in page.title()
        assert page.locator('h1').count()==1
        assert page.evaluate('Array.from(document.images).every(i=>i.naturalWidth>0)')
        if path=='/':
            page.locator('.stop button').nth(1).click()
            page.locator('#note-1').wait_for()
            page.locator('.play').click()
            page.get_by_text('Pause',exact=True).click()
            page.locator('.track label').last.click()
            page.locator('.approval').wait_for()
        if path=='/agent-harnesses/':
            page.locator('.network label').last.click()
            page.locator('.inspect h2').get_by_text('Output').wait_for()
        if path=='/capabilities/':
            page.locator('.serviceView h2').wait_for()
        if path=='/approach/':
            page.locator('.phaseNav a').last.click()
            page.locator('.phaseText h2').get_by_text('Evolve').wait_for()
        if path=='/contact/':
            page.locator('#category').wait_for()
    print('Browser errors',errors,flush=True)
    assert not errors
    for path in ['/robots.txt','/sitemap.xml','/brand/primary.svg','/brand/reverse.svg','/brand/favicon.svg','/images/crossing-2172.webp','/images/crossing-1200.webp','/images/letter-900.webp','/images/valley-760.webp','/images/valley-1144.webp','/images/social.png']:
        resource=ctx.request.get(site+path)
        print(resource.status,path,resource.headers.get('content-type'),flush=True)
        assert resource.ok
        if path.endswith('xml') or path.endswith('txt'):assert site in resource.text()
    github=browser.new_page()
    r=github.goto(repo,wait_until='domcontentloaded')
    print(r.status, github.title(),flush=True)
    assert r.ok and github.url==repo
    github.get_by_text('Public',exact=True).first.wait_for()
    print('Verified public repository', github.url, flush=True)
    browser.close()
