"""Run against a built site with python tests/prologue.py [URL]."""
import sys, os
from pathlib import Path
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv)>1 else "http://localhost:8098/prologue.html"
Path("screenshots").mkdir(exist_ok=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"),args=["--no-sandbox","--enable-unsafe-swiftshader"])
    p=b.new_page(viewport={"width":1000,"height":580})
    errors=[]
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.on("console",lambda m: print(m.text[:150]) if m.type=="error" else None)
    p.add_init_script("""for (const name of ["drawElements","drawArrays"]) {const proto=WebGL2RenderingContext.prototype, draw=proto[name]; proto[name]=function(...args){if(!window.skipDraw)draw.apply(this,args)}}
    let queue=[],now; window.requestAnimationFrame=f=>queue.push(f);
    window.advance=(n=1)=>{now??=performance.now();while(n-->0){window.skipDraw=n>0;now+=200;queue.splice(0).forEach(f=>f(now))}}""")
    def tick(n=1):
        p.evaluate("n=>advance(n)",n)
        assert not errors,errors
    def key(k,n=1):
        p.keyboard.down(k)
        tick(n)
        p.keyboard.up(k)
    def snap(name):
        p.screenshot(path="screenshots/"+("walk-" if walk else "")+name+".jpg",quality=88)
    def choose(label):
        p.get_by_role("button",name=label,exact=True).first.evaluate("el=>el.click()")
        tick()
    def status():
        print(p.locator("#goal").text_content(),p.locator("#use").text_content(),flush=True)
    def use():
        status()
        assert p.locator("#use").is_enabled()
        key('e')
    walk = "--walk" in sys.argv
    p.goto(url)
    tick()
    if walk: choose("Third person")
    else: key("e")
    snap('bench')
    use()
    key("e")
    key('l',8)
    key('ArrowUp',3)
    snap('hatch')
    use()
    key("e")
    key('j',6)
    key('w',3)
    snap('board')
    use()
    key('l',6)
    snap('cuff')
    use()
    if walk:
        choose("Skip")
        choose("Skip")
    else: key('e')
    use()
    key('j',4)
    snap('door')
    use()
    key('e')
    tick(4)
    snap("harbour")
    use()
    if walk:
        choose("Walk")
        key("c")
        key("ArrowUp",264)
    else:
        choose('Assisted ride')
        choose('Beat 0:38')
        key("c")
        key("ArrowUp",15)
        snap("ramp")
        tick(1)
        key("ArrowUp",102)
    snap("finish")
    status()
    if walk: key("c")
    key("w",7)
    snap("crate")
    use()
    key("e")
    key("e")
    use()
    use()
    use()
    snap("end")
    assert p.locator("dialog[open] h1").text_content()=="One More Run"
    assert ("You beat Nia" in p.locator("dialog p").text_content()) != walk
    print("PASS", "walk" if walk else "race")
    b.close()
