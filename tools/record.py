"""Run each component, record it in Chromium, write assets/gifs/<name>.gif.

python tools/record.py            # every component without a GIF yet
python tools/record.py flip osply # just these (re-records)
Needs: node, `pip install playwright pillow`, and
`pip install --target tools/ffmpeg imageio-ffmpeg`.
"""
import base64, ctypes, glob, http.server, functools, json, math, os, shutil, subprocess, sys, tempfile, threading, time, urllib.request
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COMP, GIFS, LOGS = (os.path.join(ROOT, *p) for p in (("components",), ("assets", "gifs"), ("tools", "logs")))
FFMPEG = glob.glob(os.path.join(ROOT, "tools", "ffmpeg", "imageio_ffmpeg", "binaries", "ffmpeg*.exe"))[0]
PORT, W, H = 5199, 1280, 720

# Steps per component. Anything not listed: scroll top to bottom.
LOAD = lambda s: [("load", s)]
WHEEL = [("wheel", 3.5, 3500), ("wait", .5), ("wheel", 2, -1800), ("wait", 1)]
WANDER = [("wander", 7), ("wait", .8)]
NAV = lambda *t: [s for x in t for s in (("click", f"nav a[href='{x}'], a[href='{x}']"), ("wait", 3.5))]
PLAN = {
    "aardvarkbookclub-hover-effect": [("into", ".spotlight", 1.5), ("wait", 1), ("hovers", ".spotlight-item", 7, .8)],
    "buckssauce-landing-page-reveal": LOAD(12),
    "3d-orbit-slider": WHEEL,
    "circular-image-gallery": [("wheel", 2.5, 2500), ("wander", 4)],
    "danielson-slider": WHEEL,
    "decathlon-analog-bloom-menu": [("wait", .5), ("click", ".nav-toggler"), ("wait", 4), ("click", ".nav-toggler"), ("wait", 2)],
    "detroit-paris-infinite-slider": WHEEL,
    "forgeautomotive-menu": [("wait", .5), ("click", ".nav-toggler"), ("wait", 2), ("hovers", ".menu-content a", 4, .7), ("click", ".nav-toggler"), ("wait", 1.8)],
    "glitchandgrit-infinite-slider": WHEEL,
    "grid-deformation-effect": WANDER,
    "gsap-hero-loading-page-review": LOAD(14),
    "interactive-ascii-footer-hover": [("wander", 4), ("clickxy", .5, .5), ("wait", 1.5), ("clickxy", .52, .5), ("wait", 1.5), ("clickxy", .5, .5), ("wait", 2.5)],
    "kaelon-view-transitions": NAV("/projects", "/info", "/"),
    "livespot360-landing-page-reveal": LOAD(12),
    "lukebaffait-animated-footer": [("scroll", 5), ("wait", 1.5), ("wander", 4)],
    "magnetic-marquee": WANDER,
    "next-clip-mask-page-transition": NAV("/gateway", "/colony", "/"),
    "obsidianassembly-page-transition": NAV("/threshold", "/sanctum", "/"),
    "offcanvas-menu": [("wait", .5), ("click", ".nav-toggler"), ("wait", 3), ("click", ".nav-toggler"), ("wait", 2)],
    "otsuka-3d-cards": [("hovers", ".card", 4, 1.6), ("wait", .5)],
    "outfit-landing-page-reveal": LOAD(9),
    "voltites-landing-page-reveal": LOAD(9),
    "wearecasey-menu": [("wait", .5), ("click", ".nav-toggler"), ("wait", 3.5), ("click", ".nav-toggler"), ("wait", 3.5)],
    "zentry-hover-animation": [("hovers", ".spot", 3, 2), ("wait", .5)],
    "confetti-burst": [("hovers", ".logo-container", 1, 3), ("moveto", .1, .1), ("hovers", ".logo-container", 1, 3)],
    "pocket": [("moveto", .40, .52), ("moveto", .62, .62), ("moveto", .5, .7), ("wait", .3), ("clickxy", .5, .7), ("wait", 2.0),
               ("press", "ArrowDown"), ("wait", 1.7), ("moveto", .6, .6), ("moveto", .5, .7), ("clickxy", .5, .7), ("wait", 2.0),
               ("press", "ArrowDown"), ("wait", 1.4), ("moveto", .42, .6), ("moveto", .5, .68), ("clickxy", .5, .68), ("wait", 2.0)],
    "touch-grass": [("moveto", .5, .44), ("wait", .5), ("clickxy", .5, .44), ("wait", 2.1), ("moveto", .4, .72), ("moveto", .66, .72), ("moveto", .5, .66),
                    ("press", "ArrowDown"), ("wait", .6), ("moveto", .69, .7), ("wait", 3.2)],
    "sleepless": [("load", 6.4), ("moveto", .7, .45), ("wait", .5), ("press", "ArrowRight"), ("wait", .6), ("press", "ArrowRight"), ("wait", .5), ("click", ".label:nth-of-type(5)"), ("wait", 4.6)],
    "contact": [("moveto", .48, .55), ("wait", 1), ("wheel", 6, 2500), ("moveto", .36, .47), ("moveto", .6, .5), ("moveto", .8, .4), ("wheel", .8, 700), ("wait", .8)],
    "opera": [("wait", .4), ("moveto", .80, .36), ("wait", .5), ("moveto", .86, .47), ("wait", .3), ("moveto", .56, .74), ("moveto", .62, .72), ("wait", .3), ("click", "#take"), ("wait", 3.2),
              ("click", "#raise"), ("wait", 2.6), ("click", "#glasses"), ("wait", 2.2)],
    "ascii-logo-interactive-grid": WANDER, "cursor-driven-material-spotlight": WANDER, "fluid-cursor-trail": WANDER, "infinite-3d-tunnel": WHEEL,
    "ascii-image-reveal": LOAD(9),
    "fullscreen-svg-menu": [("wait", .5), ("click", ".nav-toggle"), ("wait", 3), ("click", ".nav-toggle"), ("wait", 2)],
    "preloader-landing-reveal": [("load", 8), ("click", ".preloader-btn"), ("wait", 5)],
    "squiggle-curtain-menu": [("wait", .5), ("click", ".sc-trigger"), ("wait", 1.3), ("hovers", ".sc-item", 2, 1), ("click", ".sc-item:nth-child(2)"), ("wait", 1.8), ("click", ".sc-trigger"), ("wait", 1.4), ("click", ".sc-trigger"), ("wait", 1.2)],
    "card-deal": [("wait", .8), ("wheel", 6.5, 1900), ("wait", .6), ("moveto", .3, .4), ("moveto", .7, .6), ("wait", .6)],
    "flock": WANDER, "sticker": WANDER, "weight-hover": WANDER, "mosaic": WANDER,
    "gallery": [("drag", .3, .4, .7, .6), ("wait", 1.5), ("drag", .7, .6, .35, .3), ("wait", 2)],
    "gradient-card-trail": [("wait", 8)],
    "infinite-slider": WHEEL,
    "oscuro-production-menu": [("wait", .5), ("click", ".nav-toggle"), ("wait", 5)],
    "osply": LOAD(16), "realevate-landing-page": LOAD(14),
}
ROUTES = {k: [s[1].split("'")[1] for s in v if s[0] == "click" and "href" in s[1]] for k, v in PLAN.items()}
# Visible pointer for the recordings where the mouse drives the effect.
CURSOR = """()=>{const c=document.createElement('div');c.id='__cur';c.style.cssText='position:fixed;left:-50px;top:0;width:22px;height:22px;margin:-11px;border-radius:50%;background:rgba(255,255,255,.35);border:2px solid #fff;box-shadow:0 0 0 1.5px #000;z-index:2147483647;pointer-events:none';
document.documentElement.appendChild(c);addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'},true)}"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}
    def log_message(self, *a): pass


def serve(name):
    """Install + start; returns stop()."""
    d = os.path.join(COMP, name)
    if not os.path.exists(os.path.join(d, "package.json")):
        s = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Quiet, directory=d))
        threading.Thread(target=s.serve_forever, daemon=True).start()
        return lambda: (s.shutdown(), s.server_close())
    log = open(os.path.join(LOGS, name + ".log"), "w", encoding="utf8")
    if not os.path.isdir(os.path.join(d, "node_modules")):
        subprocess.run([shutil.which("npm"), "install", "--no-audit", "--no-fund"], cwd=d, stdout=log, stderr=log, check=True)
    nxt = os.path.join(d, "node_modules", "next", "dist", "bin", "next")
    cmd = ["node", nxt, "dev", "-p", str(PORT)] if os.path.exists(nxt) else \
          ["node", os.path.join(d, "node_modules", "vite", "bin", "vite.js"), "--host", "127.0.0.1", "--port", str(PORT), "--strictPort"]
    p = subprocess.Popen(cmd, cwd=d, stdout=log, stderr=log)
    def stop():
        subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)], capture_output=True); p.wait(); log.close()
    for _ in range(120):
        if p.poll() is not None: raise RuntimeError("server exited, see tools/logs/%s.log" % name)
        try: urllib.request.urlopen(f"http://127.0.0.1:{PORT}/", timeout=60); return stop
        except OSError: time.sleep(.5)
    stop(); raise RuntimeError("server never answered")


def ticks(page, secs):
    """Yield progress 0..1 by wall clock, so slow pages do not stretch the recording."""
    t0 = time.time()
    while (t := (time.time() - t0) / secs) < 1:
        yield t; page.wait_for_timeout(25)
    yield 1


def glide(page, x, y, secs, pos):
    x0, y0 = pos
    for t in ticks(page, secs):
        t = (1 - math.cos(math.pi * t)) / 2
        page.mouse.move(x0 + (x - x0) * t, y0 + (y - y0) * t)
    pos[:] = [x, y]


def wheel(page, secs, px):
    done = 0
    for t in ticks(page, secs):
        page.mouse.wheel(0, px * t - done); done = px * t


def act(page, step, pos):
    k, *a = step
    if k == "wait": page.wait_for_timeout(a[0] * 1000)
    elif k == "wheel": wheel(page, *a)
    elif k == "scroll": wheel(page, a[0], page.evaluate("document.documentElement.scrollHeight-innerHeight"))
    elif k == "into": wheel(page, a[1], page.locator(a[0]).first.bounding_box()["y"])
    elif k == "press": page.keyboard.press(a[0])
    elif k == "moveto": glide(page, W * a[0], H * a[1], .5, pos)
    elif k == "clickxy": glide(page, W * a[0], H * a[1], .4, pos); page.mouse.down(); page.mouse.up()
    elif k == "wander":
        glide(page, W * .5, H * .5, .4, pos)
        for t in ticks(page, a[0]):
            t *= a[0] * 1.9
            pos[:] = [W * (.5 + .36 * math.sin(t)), H * (.5 + .3 * math.sin(2 * t))]
            page.mouse.move(*pos)
    elif k == "drag":
        glide(page, W * a[0], H * a[1], .4, pos); page.mouse.down()
        glide(page, W * a[2], H * a[3], 1.4, pos); page.mouse.up()
    elif k in ("hovers", "click"):
        els = [e for e in page.locator(a[0]).all() if e.is_visible()]
        assert els, "nothing visible for " + a[0]
        for e in els[:a[1] if k == "hovers" else 1]:
            b = e.bounding_box(); x, y = b["x"] + b["width"] / 2, b["y"] + b["height"] / 2
            glide(page, x, y, .35, pos)
            if k == "click": page.mouse.down(); page.mouse.up()
            else:
                glide(page, x + min(40, b["width"] / 5), y + min(20, b["height"] / 5), a[2], pos)


def record(browser, name):
    steps = PLAN.get(name)
    ctx = browser.new_context(viewport={"width": W, "height": H}); page = ctx.new_page()
    problems = []
    page.on("pageerror", lambda e: problems.append("pageerror: " + str(e)[:300]))
    page.on("response", lambda r: r.status >= 400 and "favicon" not in r.url and problems.append(f"{r.status} {r.url}"))
    page.on("console", lambda m: m.type == "error" and "favicon" not in str(m.location) and problems.append("console: " + m.text[:300]))
    # Next blocks its dev socket on 127.0.0.1, which silently kills client-side navigation
    url = f"http://{'localhost' if os.path.isdir(os.path.join(COMP, name, '.next')) else '127.0.0.1'}:{PORT}"
    for r in ROUTES.get(name, []): page.goto(url + r)          # compile Next routes first
    page.goto(url + "/", wait_until="load"); page.wait_for_timeout(2500)
    frames, cdp = [], ctx.new_cdp_session(page)
    def on(e):
        frames.append((e["metadata"]["timestamp"], base64.b64decode(e["data"])))
        try: cdp.send("Page.screencastFrameAck", {"sessionId": e["sessionId"]})
        except Exception: pass                                 # late frame while the page is closing
    cdp.on("Page.screencastFrame", on)
    page.add_style_tag(content="nextjs-portal{display:none!important}")
    if steps is None:
        vh = page.evaluate("(document.documentElement.scrollHeight-innerHeight)/innerHeight")
        if vh < .1: problems.append("page does not scroll")
        steps = [("scroll", min(10, max(5, vh * 1.3))), ("wait", 1.2)]
    pos = [W * .5, H * .9]
    if any(s[0] in ("click", "hovers", "wander", "drag") for s in steps): page.evaluate(CURSOR)
    page.mouse.move(*pos)
    start = dict(format="jpeg", quality=92, everyNthFrame=1 if steps[0][0] == "load" else 2)
    if steps[0][0] == "load":
        # one flickering corner pixel: the screencast otherwise loses a lone final repaint
        page.add_init_script("""addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');let n=0;
            d.style.cssText='position:fixed;right:0;bottom:0;width:1px;height:1px;z-index:2147483647;pointer-events:none';document.documentElement.appendChild(d);
            (function f(){d.style.background=n++%2?'#000':'#010101';requestAnimationFrame(f)})()})""")
        page.reload(wait_until="commit"); cdp.send("Page.startScreencast", start); page.wait_for_timeout(steps[0][1] * 1000)
        for s in steps[1:]: act(page, s, pos)
    else:
        cdp.send("Page.startScreencast", start)
        for s in steps: act(page, s, pos)
    end = time.time(); cdp.send("Page.stopScreencast"); ctx.close()
    return frames, end, list(dict.fromkeys(problems))


def to_gif(frames, end, out):
    with tempfile.TemporaryDirectory() as t:
        with open(os.path.join(t, "l.txt"), "w") as l:
            for i, (ts, data) in enumerate(frames):
                open(os.path.join(t, f"{i:05}.jpg"), "wb").write(data)
                nxt = frames[i + 1][0] if i + 1 < len(frames) else max(end, ts + .05)
                l.write(f"file '{i:05}.jpg'\nduration {max(nxt - ts, .001):.4f}\n")
            l.write(f"file '{i:05}.jpg'\n")                     # concat ignores the last duration otherwise
        for w, fps in ((640, 15), (560, 12), (480, 10), (400, 8)):       # step down until it is a sane size for a README
            vf = f"fps={fps},scale={w}:-2:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle"
            subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-i", os.path.join(t, "l.txt"), "-vf", vf, out], check=True)
            if os.path.getsize(out) < 6e6: break


def sheet(gif, out):
    im = Image.open(gif); n = im.n_frames; s = Image.new("RGB", (4 * 320, 2 * 180))
    for i in range(8):
        im.seek(min(n - 1, i * (n - 1) // 7)); s.paste(im.convert("RGB").resize((320, 180)), (i % 4 * 320, i // 4 * 180))
    s.save(out); return n


if __name__ == "__main__":
    os.makedirs(GIFS, exist_ok=True); os.makedirs(LOGS, exist_ok=True)
    names = sys.argv[1:] or [d for d in sorted(os.listdir(COMP)) if not os.path.exists(os.path.join(GIFS, d + ".gif"))]
    with sync_playwright() as p:
        for name in names:
            m = ctypes.create_string_buffer(64); m[0:4] = (64).to_bytes(4, "little")
            ctypes.windll.kernel32.GlobalMemoryStatusEx(m)
            free = int.from_bytes(m[16:24], "little") / 1e6
            if free < 700: print(f"STOP before {name}: only {free:.0f}MB RAM free", flush=True); break
            t0, stop = time.time(), None
            browser = p.chromium.launch(channel="chromium", args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
            try:
                stop = serve(name); frames, end, problems = record(browser, name)
                gif = os.path.join(GIFS, name + ".gif"); to_gif(frames, end, gif)
                n = sheet(gif, os.path.join(LOGS, name + ".png"))
                print(f"OK   {name}: {len(frames)} captured, {n} in gif, {os.path.getsize(gif)/1e6:.1f}MB, {time.time()-t0:.0f}s", *problems, sep="\n     ! " if problems else "", flush=True)
            except Exception as e:
                print(f"FAIL {name}: {type(e).__name__}: {str(e)[:400]}", flush=True)
            finally:
                browser.close()
                if stop: stop()
