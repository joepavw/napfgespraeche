#!/usr/bin/env python3
"""Rendert ein Erklärvideo aus video/scripts/<slug>.json → public/videos/<slug>.mp4 (+ .vtt, .jpg, -skript.md).
Aufruf: python3 video/render.py <slug> [--preview]  (preview: nur Standbilder pro Szene nach video/preview/)"""
import json, os, subprocess, sys, pathlib, math
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30
W, H = 1920, 1080

def fmt(t):
    m, s = divmod(t, 60); return f"{int(m):02d}:{s:06.3f}".replace('.', ',')
def vtt_ts(t):
    m, s = divmod(t, 60); return f"{int(m):02d}:{s:06.3f}"

def main():
    slug = sys.argv[1]; preview = '--preview' in sys.argv
    spec = json.loads((ROOT / 'video/scripts' / f'{slug}.json').read_text())
    out_dir = ROOT / 'public/videos'; out_dir.mkdir(exist_ok=True)
    tmp = ROOT / 'video/tmp' / slug; tmp.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        page.goto((ROOT / 'video/player.html').as_uri())
        page.wait_for_timeout(300)
        total = page.evaluate('spec => window.__load(spec)', spec)
        bounds = page.evaluate('window.__sceneBounds()')
        caps = page.evaluate('window.__captions()')
        page.evaluate('document.fonts.ready'); page.wait_for_timeout(200)
        if preview:
            pd = ROOT / 'video/preview'; pd.mkdir(exist_ok=True)
            for i, (st, du) in enumerate(bounds):
                page.evaluate(f'window.__seek({st + min(du - 0.5, 4.5)})')
                page.screenshot(path=str(pd / f'{slug}-{i+1:02d}.jpg'), type='jpeg', quality=85)
            print('preview →', pd, 'total', round(total, 1), 's'); b.close(); return
        parts = []
        for i, (st, du) in enumerate(bounds):
            part = tmp / f'scene{i+1:02d}.mp4'; parts.append(part)
            if part.exists() and part.stat().st_size > 1000: continue
            tmpname = tmp / f'scene{i+1:02d}.part.mp4'
            n = round(du * FPS)
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-crf', '21', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), str(tmpname)], stdin=subprocess.PIPE)
            for f in range(n):
                page.evaluate(f'window.__seek({st + f / FPS})')
                ff.stdin.write(page.screenshot(type='jpeg', quality=92))
            ff.stdin.close(); ff.wait()
            if ff.returncode == 0: tmpname.rename(part)
            else: sys.exit(f'ffmpeg failed on scene {i+1}')
            print(f'scene {i+1}/{len(bounds)} done ({du:.1f}s)', flush=True)
        # poster
        ps = spec.get('posterAt', bounds[0][0] + 2.5)
        page.evaluate(f'window.__seek({ps})')
        page.screenshot(path=str(out_dir / f'{slug}.jpg'), type='jpeg', quality=85)
        b.close()
    lst = tmp / 'list.txt'; lst.write_text(''.join(f"file '{p}'\n" for p in parts))
    final = out_dir / f'{slug}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', '-movflags', '+faststart', str(final)], check=True)
    # captions
    vtt = ['WEBVTT', '']
    for k, c in enumerate(caps, 1):
        vtt += [str(k), f"{vtt_ts(c['start'])} --> {vtt_ts(c['end'])}", c['text'], '']
    (out_dir / f'{slug}.vtt').write_text('\n'.join(vtt))
    # script sheet for the speaker
    md = [f"# Sprechertext · {spec.get('episodeLabel','')}", '', f"**{spec['scenes'][0].get('title','')}**  ", f"Gesamtlänge geplant: {int(total//60)}:{int(total%60):02d} min · {sum(len(s.get('vo','').split()) for s in spec['scenes'])} Wörter", '',
          'Timecodes sind die geplante Szenenlänge. Sprich in deinem Tempo – das Video wird nach deiner Aufnahme auf die echten Zeiten geschnitten.', '']
    for i, s in enumerate(spec['scenes']):
        st, du = bounds[i]
        md += [f"## {i+1}. {s.get('kicker') or s.get('title','')}  ", f"`{int(st//60)}:{int(st%60):02d}` – `{int((st+du)//60)}:{int((st+du)%60):02d}` ({du:.0f} s)", '', s.get('vo', ''), '']
    (out_dir / f'{slug}-sprechertext.md').write_text('\n'.join(md))
    print('done →', final, f'{final.stat().st_size/1e6:.1f} MB', f'{total:.0f}s')

if __name__ == '__main__':
    main()
