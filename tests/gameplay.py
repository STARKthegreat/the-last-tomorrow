"""Run from repo root after npm ci and installing Python Playwright + Chromium."""
import shutil
import subprocess
import tempfile
import threading
from functools import partial
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import os

temp = tempfile.TemporaryDirectory()
work = Path(temp.name)
shutil.copytree('src',work/'src')
shutil.copytree('public',work/'public')
for path in ('index.html','package.json'):
    shutil.copy(path,work)
(work/'node_modules').symlink_to(Path('node_modules').resolve(),target_is_directory=True)
entry=work/'src/main.js'
entry.write_text(entry.read_text().replace('requestAnimationFrame(animate);','')+'\n'+Path('tests/harness.js').read_text())
subprocess.run(['node','node_modules/vite/bin/vite.js','build'],cwd=work,check=True)
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(work/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
shots=Path(os.environ.get('CAPTURES','screenshots'))
shots.mkdir(exist_ok=True)
w=sync_playwright().start()
b=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
p=b.new_page(viewport={'width':1200,'height':675})
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
p.on('console',lambda m:print('LOG',m.text[:480]) if m.type=='error' else None)
p.route('https://**',lambda r:r.fulfill(status=200,body='',content_type='text/css'))
p.goto('http://127.0.0.1:%d/'%server.server_port,wait_until='domcontentloaded')
p.set_default_timeout(60000)
p.wait_for_selector('body[data-comparison-ready]')
assert all(int(i)>0 for i in p.locator('body').get_attribute('data-comparison-ready').split(','))
for i in ['start','begin','continue']:p.locator('#'+i).evaluate('e=>e.click()')
ev=p.evaluate
key=p.keyboard.press
def shot(name):
 if os.getenv('SKIP_SHOTS'):return
 ev('qa.draw()')
 p.screenshot(path=str(shots/(name+'.png')),timeout=90000)
print('ready',ev('qa.state'))
key('c')
print(ev('qa.step(15)'))
shot('Eli-Yard')
def move(k,n):
 p.keyboard.down(k)
 v=ev(f'qa.step({n})')
 p.keyboard.up(k)
 print(k,v)
 return v
assert move('ArrowUp',45)[2]<6
assert move('ArrowDown',45)[2]>8
p.keyboard.down('Shift')
assert move('d',30)[0]>3.4
p.keyboard.up('Shift')
shot('Eli-Sprint')
assert move('Space',15)[1]>2
ev('qa.step(60)')
key('x')
assert ev('qa.step(20)')[3]
ev('qa.go(-6,-8.6,0,-.18)')
shot('Eli-Cover')
key('x')
ev('qa.step(10)')
key('e')
ev('qa.step(22)')
shot('Eli-Salvage')
ev('qa.step(40)')
ev('qa.go(0,-73)')
assert move('w',75)[2]>-75.2
for id in 'signal scrap2 scrap3 scrap4 scrap5 cell1 cell2 cell3 data1 data2 keycard relay'.split():
 print(id,ev(f"qa.use('{id}')"))
assert ev('qa.state')[5]
ev('qa.go(0,-73)')
assert move('w',80)[2]<-77
key('c')
ev('qa.go(0,-83)')
shot('Eli-Lab')
for id in 'professor nodeA nodeC nodeA nodeB nodeC'.split():
 result=ev(f"qa.use('{id}')")
 print(id,result)
 if id=='nodeC' and not result[6]:assert result[4]==0
assert ev('qa.state')[6]
p.wait_for_timeout(200)
assert not errors,errors
print('Chapter completed')
b.close()
