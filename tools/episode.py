#!/usr/bin/env python3
"""Folgen-Werkzeug für die Wissen-Pipeline.

  python3 tools/episode.py list            # alle Folgen: Nr, Status (Artikel/Video/Transkript), Titel
  python3 tools/episode.py next [N]        # die nächsten N Folgen ohne Artikel (nach Downloads/Alter), Standard 10
  python3 tools/episode.py transcript 73   # Transkript holen → tools/transcripts/73.txt (Feed-JSON, sonst Whisper aus MP3)
  python3 tools/episode.py meta 73         # Titel, Link, Datum, Dauer, Beschreibung als JSON
"""
import json, re, sys, pathlib, subprocess, html, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TDIR = ROOT / 'tools/transcripts'; TDIR.mkdir(exist_ok=True)
FEED = 'https://napfgespraeche.podigee.io/feed/mp3'

def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=60).read()

def episodes():
    cache = TDIR / 'feed.xml'
    x = fetch(FEED).decode('utf-8', 'replace'); cache.write_text(x)
    out = {}
    for it in re.findall(r'<item>(.*?)</item>', x, re.S):
        title = html.unescape(re.search(r'<title>(.*?)</title>', it, re.S).group(1)).strip()
        link = re.search(r'<link>(.*?)</link>', it).group(1).strip()
        m = re.search(r'#\s?(\d+)', title) or re.search(r'podigee\.io/(\d+)-', link)
        if not m: continue
        n = int(m.group(1))
        desc = re.search(r'<description>(.*?)</description>', it, re.S)
        desc = html.unescape(re.sub(r'<[^>]+>', ' ', desc.group(1))) if desc else ''
        desc = re.sub(r'\s+', ' ', desc).strip()
        out[n] = {
            'n': n, 'title': title, 'link': link,
            'pubDate': re.search(r'<pubDate>(.*?)<', it).group(1),
            'duration': int((re.search(r'<itunes:duration>(\d+)', it) or [0, 0])[1]),
            'mp3': re.search(r'<enclosure url="([^"]+)"', it).group(1),
            'transcriptJson': (re.search(r'<podcast:transcript url="([^"]+\.json)"', it) or [None, None])[1],
            'desc': desc[:1500],
        }
    return out

def status(n):
    art = list((ROOT / 'src/content/artikel').glob(f'{n}-*.md'))
    vid = list((ROOT / 'public/videos').glob(f'{n}-*.mp4'))
    tr = (TDIR / f'{n}.txt').exists()
    return ('A' if art else '-') + ('V' if vid else '-') + ('T' if tr else '-')

def transcript(n, eps):
    out = TDIR / f'{n}.txt'
    if out.exists() and out.stat().st_size > 2000: print(out); return
    e = eps[n]
    if e['transcriptJson']:
        j = json.loads(fetch(e['transcriptJson']))
        segs = j if isinstance(j, list) else j.get('segments', [])
        words = ' '.join((s.get('body') or s.get('text') or '').strip() for s in segs)
        out.write_text(re.sub(r'\s+', ' ', words).strip()); print(out, len(words.split()), 'Wörter (Feed)'); return
    # Whisper
    mp3 = TDIR / f'{n}.mp3'; wav = TDIR / f'{n}.wav'
    if not mp3.exists(): mp3.write_bytes(fetch(e['mp3']))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(mp3), '-ac', '1', '-ar', '16000', str(wav)], check=True)
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', '--break-system-packages', 'faster-whisper'], check=True)
        from faster_whisper import WhisperModel
    import numpy as np, wave
    model = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
    w = wave.open(str(wav)); audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    segs, _ = model.transcribe(audio, language='de', beam_size=1, vad_filter=True)
    with open(out, 'w') as f:
        for s in segs: f.write(s.text.strip() + ' '); f.flush()
    mp3.unlink(missing_ok=True); wav.unlink(missing_ok=True)
    print(out, len(out.read_text().split()), 'Wörter (Whisper)')

def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'list'
    eps = episodes()
    if cmd == 'list':
        for n in sorted(eps, reverse=True): print(f"{n:>4}  {status(n)}  {eps[n]['duration']//60:>3} min  {eps[n]['title']}")
        print(f"\n{len(eps)} Folgen · A=Artikel V=Video T=Transkript")
    elif cmd == 'next':
        k = int(sys.argv[2]) if len(sys.argv) > 2 else 10
        todo = [n for n in sorted(eps, reverse=True) if status(n)[0] == '-']
        prio = (ROOT / 'tools/priority.txt')
        order = [int(x) for x in prio.read_text().split()] if prio.exists() else []
        todo.sort(key=lambda n: (order.index(n) if n in order else 10_000, -n))
        for n in todo[:k]: print(n, eps[n]['title'])
        print(f"\n{len(todo)} Folgen offen")
    elif cmd == 'transcript':
        for a in sys.argv[2:]: transcript(int(a), eps)
    elif cmd == 'meta':
        print(json.dumps(eps[int(sys.argv[2])], ensure_ascii=False, indent=1))

if __name__ == '__main__':
    main()
