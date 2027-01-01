from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from pathlib import Path
import sys
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory='out')) as s,sync_playwright() as p:
 Thread(target=s.serve_forever,daemon=True).start()
 base='http://127.0.0.1:'+str(s.server_port)
 b=p.chromium.launch(channel='chrome')
 page=b.new_page(viewport={'width':1366,'height':830})
 page.goto(base,wait_until='networkidle')
 print(page.evaluate('document.getAnimations().map(x=>x.animationName)'),flush=True)
 for sel in ['.hero','.question','.forest','.practice','.together','footer']:
  el=page.locator(sel)
  el.evaluate("el=>el.scrollIntoView({behavior:'instant',block:'center'})")
  page.wait_for_timeout(100)
  el.screenshot(path=out/(sel.strip('.')+'.png'),style='header{visibility:hidden}')
 if 'motion' in str(out):
  for w,h in [(1366,830),(390,844)]:
   page.set_viewport_size({'width':w,'height':h})
   for sel in ['.crossing','.question','.circuit','.together','footer']:
    for i,f in enumerate([1.05,.76,.36]):
     page.locator(sel).evaluate('(el,f)=>scrollBy({top:el.getBoundingClientRect().top-innerHeight*f+el.offsetHeight*.42,behavior:"instant"})',f)
     page.wait_for_timeout(200)
     page.screenshot(path=out/f'{w}-{sel.strip(".")}-{i}.png')
 b.close()
 s.shutdown()
