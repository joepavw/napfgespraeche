#!/usr/bin/env python3
"""Meldet URLs per IndexNow (Bing, Yandex, Seznam, Naver – wird von Copilot/ChatGPT-Suche genutzt).
Aufruf: python3 tools/indexnow.py <url ...>   oder ohne Argumente = komplette Sitemap."""
import sys, re, json, pathlib, urllib.request
key = (pathlib.Path(__file__).parent / 'indexnow.key').read_text().strip()
urls = sys.argv[1:]
if not urls:
    sm = urllib.request.urlopen('https://napfgespraeche.de/sitemap-0.xml', timeout=30).read().decode()
    urls = re.findall(r'<loc>([^<]+)</loc>', sm)
body = json.dumps({'host': 'napfgespraeche.de', 'key': key, 'keyLocation': f'https://napfgespraeche.de/{key}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/IndexNow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try: print('IndexNow', urllib.request.urlopen(req, timeout=30).status, len(urls), 'URLs')
except urllib.error.HTTPError as e: print('IndexNow-Fehler', e.code, e.read()[:200])
