#!/usr/bin/env python3
"""Bedien-Animationen für die Rechner: steuert die echte Seite mit Playwright, zeichnet Cursor + Schritt-Hinweis ein
und schreibt public/videos/demo-<name>.mp4 + .jpg. Aufruf: python3 video/demo.py [name ...]  (Server auf :4322 mit dist/)"""
import sys, subprocess, time, pathlib, shutil
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]; OUT = ROOT / 'public/videos'; TMP = ROOT / 'video/tmp/demo'; TMP.mkdir(parents=True, exist_ok=True)
BASE = 'http://localhost:4322'
W, H = 900, 620

OVERLAY = """
(() => {
  const c = document.createElement('div'); c.id = '__cur';
  c.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;border-radius:50%;background:rgba(245,53,126,.85);box-shadow:0 0 0 6px rgba(245,53,126,.25);pointer-events:none;z-index:2147483647;transform:translate(-50%,-50%);transition:left .35s ease,top .35s ease';
  document.body.appendChild(c);
  const b = document.createElement('div'); b.id = '__step';
  b.style.cssText = 'position:fixed;left:0;right:0;top:0;background:#0f151b;color:#fff;font:600 22px/1.3 Poppins,system-ui,sans-serif;padding:14px 24px;border-bottom:3px solid #f5357e;box-shadow:0 8px 24px rgba(0,0,0,.5);z-index:2147483646;opacity:0;transition:opacity .3s;text-align:center';
  document.body.appendChild(b);
  window.__cursor = (x, y) => { c.style.left = x + 'px'; c.style.top = y + 'px'; };
  window.__click = () => { c.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.6)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 300 }); };
  window.__step = (t) => { if (!t) { b.style.opacity = 0; return; } b.textContent = t; b.style.opacity = 1; };
  document.documentElement.style.scrollBehavior = 'auto';
  const st = document.createElement('style'); st.textContent = '.calc__demo{display:none!important} .site-header,header.site{display:none!important} body{padding-top:0!important}'; document.head.appendChild(st);
})();
"""

class Demo:
    def __init__(self, page): self.p = page; self.p.evaluate(OVERLAY)
    def step(self, text, pause=1.2): self.p.evaluate('t => window.__step(t)', text); time.sleep(pause)
    def _pt(self, sel):
        el = self.p.locator(sel).first; el.scroll_into_view_if_needed(); time.sleep(.3)
        bb = el.bounding_box(); return bb['x'] + min(bb['width'] / 2, 160), bb['y'] + bb['height'] / 2
    def move(self, sel, pause=.6):
        x, y = self._pt(sel); self.p.mouse.move(x, y, steps=12); self.p.evaluate('([x,y]) => window.__cursor(x,y)', [x, y]); time.sleep(pause)
    def click(self, sel, pause=.8):
        self.move(sel, .3); self.p.evaluate('window.__click()'); self.p.locator(sel).first.click(); time.sleep(pause)
    def type(self, sel, text, pause=.8):
        self.click(sel, .2); self.p.locator(sel).first.fill(''); self.p.locator(sel).first.type(str(text), delay=90); time.sleep(pause)
    def select(self, sel, value, pause=.8):
        self.click(sel, .2); self.p.locator(sel).first.select_option(value); time.sleep(pause)
    def scroll_to(self, sel, pause=1.5):
        self.p.locator(sel).first.scroll_into_view_if_needed(); time.sleep(pause)
    def smooth_scroll(self, px, dur=1.6):
        steps = 24
        for i in range(steps): self.p.mouse.wheel(0, px / steps); time.sleep(dur / steps)

def demo_energie(d: Demo):
    d.step('1 · Tierart, Geschlecht und Gewicht eintragen')
    d.select('#species', 'dog'); d.type('#weight', '24'); d.select('#bcs', '5')
    d.step('2 · Rasse-Stoffwechsel, Lebensphase und Aktivität wählen')
    d.select('#breedtype', '1'); d.select('#stage', 'adult'); d.select('#activity', 'normal')
    d.step('3 · Futterart wählen – dann die Tagesmenge in Gramm berechnen')
    d.select('#foodtype', '150')
    d.step('4 · Auf „Berechnen“ klicken'); d.click('#calc-form button[type=submit]', 1.2)
    d.step('Ergebnis: Energiebedarf, Futtermenge und der komplette Rechenweg', 1); d.scroll_to('#calc-result', 3.5)
    d.step(None); d.smooth_scroll(260); time.sleep(2)

def demo_calcium(d: Demo):
    d.step('1 · Tierart, Lebensphase und Energiebedarf aus dem Energierechner')
    d.select('#species', 'dog'); d.select('#stage', 'adult'); d.type('#kcal', '1070')
    d.step('2 · Zutaten der Tagesration mit Gramm eintragen – Werte sind überschreibbar')
    d.move('.rows .row:nth-child(2) .g'); d.type('.rows .row:nth-child(2) .g', '300'); d.move('.rows .row:nth-child(3) .g', .4)
    d.step('3 · Calciumquelle wählen'); d.select('#sup', 'eierschale')
    d.step('Zielverhältnis Calcium : Phosphor – Standard 1,3 : 1, die „1“ ist immer Phosphor', 1.5); d.move('#target', .5)
    d.step('Mit den Pfeilen höher stellen … 1,4 : 1 … 1,5 : 1', .3)
    for v in ('1.4', '1.5'): d.p.locator('#target').fill(v); d.p.evaluate('window.__click()'); time.sleep(1.1)
    d.step('… oder tiefer: 1,2 : 1 – Praxisziel liegt zwischen 1,2 und 1,5 : 1', .3)
    for v in ('1.4', '1.3', '1.2'): d.p.locator('#target').fill(v); d.p.evaluate('window.__click()'); time.sleep(1.0)
    d.p.locator('#target').fill('1.3'); time.sleep(.8)
    d.step('4 · „Ration bilanzieren“'); d.click('#ca-form button[type=submit]', 1.2)
    d.step('Ergebnis: Calcium, Phosphor, Ca:P – und die nötige Ergänzung in Gramm', 1); d.scroll_to('#ca-result', 2.5)
    d.step('Passende Canina-Produkte mit Tagesmenge', .5); d.scroll_to('#canina', 2.5); d.step(None); time.sleep(1)

def demo_etikett(d: Demo):
    d.step('1 · Tierart und Lebensphase wählen'); d.select('#species', 'dog'); d.select('#stage', 'adult')
    d.step('2 · Analytische Bestandteile vom Etikett abtippen (Feuchte, Protein, Fett, Faser, Asche)')
    d.type('#moist', '10'); d.type('#cp', '24'); d.type('#cf', '12'); d.type('#cfib', '3'); d.type('#ash', '7')
    d.step('3 · Zusatzstoffe je kg eintragen – was fehlt, bleibt leer'); d.type('#ca', '1.2'); d.type('#p', '0.9'); d.type('#vitD', '1200'); d.type('#zn', '120'); d.type('#iod', '1.5')
    d.step('4 · Prüfen lassen'); d.click('#f button[type=submit]', 1.2)
    d.step('Ergebnis: Energie, Kohlenhydratanteil und jeder Nährstoff gegen FEDIAF', 1); d.scroll_to('#out', 3.5); d.step(None); d.smooth_scroll(300); time.sleep(2)

def demo_omega(d: Demo):
    d.step('1 · Gewicht, Ziel und Energiebedarf eintragen'); d.type('#weight', '24'); d.select('#goal', 'erhaltung'); d.type('#kcal', '1070')
    d.step('2 · Fettquellen der Ration mit Gramm eintragen'); d.move('.rows .row:nth-child(2) .g'); d.type('.rows .row:nth-child(2) .g', '300'); d.move('.rows .row:nth-child(3) .g', .4)
    d.step('3 · Öl wählen, mit dem die Lücke geschlossen werden soll'); d.move('#oil')
    d.step('4 · Berechnen'); d.click('#f button[type=submit]', 1.2)
    d.step('Ergebnis: Omega-3 zu Omega-6, EPA+DHA je kg – und wie viel Öl fehlt', 1); d.scroll_to('#out', 3.5); d.step(None); d.smooth_scroll(300); time.sleep(2)

def demo_ration(d: Demo):
    d.step('1 · Tier, Lebensphase, Energiebedarf und Zubereitung'); d.select('#species', 'dog'); d.select('#stage', 'adult'); d.type('#kcal', '1070'); d.select('#prep', 'raw')
    d.step('2 · Vorlage laden oder Zutaten einzeln wählen – alle Werte aus dem BLS 4.0'); d.click('[data-preset=dog]', 1); d.move('.rows .row:nth-child(2) .ing'); d.move('.rows .row:nth-child(5) .g', .4)
    d.step('3 · Mengen anpassen, Zutaten hinzufügen'); d.type('.rows .row:nth-child(2) .g', '450'); d.move('#add')
    d.step('4 · „Ration bilanzieren“'); d.click('#ra-form button[type=submit]', 1.2)
    d.step('Ergebnis: Energie, Ca:P, Ampel für 12 Kernnährstoffe', 1); d.scroll_to('#ra-result', 2.5)
    d.step('Was fehlt – und womit du es schließt', .5); d.scroll_to('#fix', 2.5)
    d.step('Alle 40+ Nährstoffe je 1.000 kcal im Detail', .5); d.click('#ra-result details:first-of-type summary', .5); d.smooth_scroll(500, 2); d.step(None); time.sleep(1)

DEMOS = { 'energie': ('/rechner/', demo_energie), 'calcium': ('/rechner/calcium/', demo_calcium), 'etikett': ('/rechner/etikett/', demo_etikett), 'omega': ('/rechner/omega/', demo_omega), 'ration': ('/rechner/ration/', demo_ration) }

def record(name):
    path, fn = DEMOS[name]
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width': W, 'height': H}, record_video_dir=str(TMP), record_video_size={'width': W, 'height': H}, device_scale_factor=1)
        ctx.route('**/elfsightcdn.com/**', lambda r: r.abort()); ctx.route('**/calendly.com/**', lambda r: r.abort())
        pg = ctx.new_page(); pg.goto(BASE + path); pg.wait_for_timeout(600)
        d = Demo(pg); time.sleep(.8); fn(d); time.sleep(.8)
        webm = pathlib.Path(pg.video.path()); ctx.close(); b.close()
    mp4 = OUT / f'demo-{name}.mp4'; jpg = OUT / f'demo-{name}.jpg'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '0.6', '-i', str(webm), '-an', '-c:v', 'libx264', '-crf', '26', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-r', '30', '-vf', 'scale=1280:-2', str(mp4)], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '2', '-i', str(mp4), '-frames:v', '1', '-q:v', '4', str(jpg)], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp4)], capture_output=True, text=True).stdout.strip())
    webm.unlink(missing_ok=True); print(name, f'{dur:.0f} s', f'{mp4.stat().st_size / 1e6:.1f} MB')

if __name__ == '__main__':
    for n in (sys.argv[1:] or DEMOS): record(n)
