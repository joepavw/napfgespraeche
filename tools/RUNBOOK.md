# Runbook: Wissen-Artikel + Erklärvideo je Podcastfolge

Ziel: Zu jeder Napfgespräche-Folge ein faktengeprüfter Fachartikel (`/wissen/<slug>/`) mit eingebettetem
3-Minuten-Erklärvideo im Napfgespräche-CI. Vorgabe: **10 Folgen pro Tag** – zwei Läufe täglich (2:41 und 11:41 Uhr) mit je 5 Folgen, bis alle durch sind. Jede begonnene Folge wird komplett fertig (Artikel + Faktencheck + Video + Push).

## 0. Setup (frische Umgebung)

```bash
git clone https://github.com/joepavw/napfgespraeche && cd napfgespraeche
npm ci
pip install -q --break-system-packages playwright faster-whisper numpy pillow && python3 -m playwright install chromium
which ffmpeg || (apt-get install -y ffmpeg)
python3 tools/episode.py list        # Status aller Folgen: A=Artikel V=Video T=Transkript
python3 tools/episode.py next 5      # die nächsten 5 offenen Folgen (neueste zuerst)
```

Wenn `next` keine offenen Folgen mehr meldet: nichts tun, Joe kurz melden, fertig.

## 1. Pro Folge – Reihenfolge einhalten

**Artikel zuerst für alle 5 Folgen schreiben, prüfen und pushen. Danach die Videos einzeln rendern und
nach jedem Video pushen.** So bleibt bei Abbruch der Fortschritt erhalten.

### 1.1 Transkript

```bash
python3 tools/episode.py meta 73          # Titel, Link, Datum, Dauer, Beschreibung
python3 tools/episode.py transcript 73    # → tools/transcripts/73.txt (Feed-Transkript, sonst Whisper ~15 % der Laufzeit)
```

Transkript vollständig lesen (Read-Tool, bei >6.000 Wörtern in zwei Teilen). Nie aus der Beschreibung allein schreiben.

### 1.2 Artikel schreiben → `src/content/artikel/<nr>-<slug>.md`

Muster, an die sich jeder Artikel hält (Frontmatter, Länge, Ton, Tabellen, FAQ, Quellen):
`src/content/artikel/82-darmschleimhaut-hund-vergessenes-organ.md` und `68-sibo-bam-…md`.
Schema: `src/content.config.ts` (Pflichtfelder: title, description, episode, episodeTitle, episodeUrl, pubDate,
topics, species, author, readingTime, takeaways 5–7, faq 4–7, sources 3–6, video.duration).

Regeln:
- Fachartikel **1.200–1.800 Wörter** Fließtext, du-Form, Joe und Sabine als handelnde Personen („Joes Bild dafür…“, „Sabine hört täglich…“).
- Struktur: Einstieg mit dem Problem aus Haltersicht → Mechanismus/Erklärung → Praxis (Tabellen, Fahrpläne, Checklisten) → Fall aus der Praxis wenn in der Folge → Fazit. H2-Überschriften, keine H1 im Body.
- Inhalt nur aus der Folge. Nichts erfinden, was Joe und Sabine nicht gesagt haben. Wo sie Zahlen nennen, Zahlen übernehmen – und im Faktencheck prüfen.
- Medikamente/Dosierungen: wie in der Folge genannt, mit Hinweis „Beispiel aus der Praxis, nur über Tierarzt/Therapeut“.
- `topics`: bestehende Begriffe wiederverwenden (siehe andere Artikel), max. 4. `species`: Hund und/oder Katze.
- `episodeUrl`: der `link` aus `meta`. `pubDate`: heutiges Datum. Slug: `<nr>-<3-6 Schlüsselwörter>`.
- Der Artikel-Template-Code bindet Community-Einladung, Chat-Prefill, Video und Schema automatisch ein – im Markdown nichts davon.

### 1.2a Humanisierung (Pflicht – Joe: „ganz wichtig“)

Die Texte müssen klingen wie von Joe und Sabine geschrieben, nicht wie von einem Modell. Vor dem Faktencheck einen eigenen
Lesedurchgang nur dafür machen. Konkrete Regeln:

- **Stimme:** Joe und Sabine sprechen aus der Praxis – „In meiner Beratung sehe ich…“, „Sabine hört den Satz jede Woche“. Haltung zeigen,
  auch mal zuspitzen oder widersprechen. Ein Artikel darf eine Meinung haben.
- **Rhythmus:** Satzlängen mischen. Kurze Sätze. Dann wieder ein langer, der etwas erklärt und dabei einen Nebengedanken mitnimmt. Keine
  drei Sätze hintereinander mit gleichem Bau.
- **Keine KI-Muster:** keine Dreier-Aufzählungen aus Reflex, keine Doppelpunkt-Pointen am Satzende („Das Ergebnis: …“), keine Gedankenstrich-
  Kaskaden, kein „Es ist nicht X, sondern Y“ als Dauerfigur, kein „Lass uns…“, kein „Fazit“-Absatz, der alles wiederholt. Keine Floskeln wie
  „in der heutigen Zeit“, „ganzheitlich betrachtet“, „spannend“, „essenziell“, „nachhaltig“ (außer wörtlich gemeint), „tauchen wir ein“.
- **Keine Meta-Kommentare zum eigenen Text** (Joe: „So würde ich nie reden“): nicht ankündigen, dass ein Satz wichtig ist, ein Bild „trägt“ oder sich etwas „durch die Folge zieht“. Verboten sind Formeln wie „der Satz, der alles trägt“, „eine Zahl, an der sich alles festmacht“, „hier liegt der Denkfehler“, „das ist der Teil, bei dem…“, „kurz gesagt“, „so weit, so gesund“, „deutlicher kann man es nicht sagen“, „und genau das ist die Falle“, „Joes Bild dafür“, „ehrlich gesagt“ als Füllsel. Einfach das Ding sagen. Das Bild bringen, ohne es anzukündigen.
- **Konkret statt abstrakt:** Hund mit Namen, Situation, Uhrzeit, Geruch, Teppich. Zahlen aus der Folge, nicht „viele Studien zeigen“.
- **Formatierung sparsam:** Fett nur für den einen Begriff, der zählt, nicht für jeden zweiten. Tabellen nur, wo sie wirklich Vergleich
  oder Fahrplan sind – höchstens zwei pro Artikel. Listen nicht als Ersatz für Absätze. Mehr Fließtext als Struktur.
- **Überschriften** wie gesprochene Sätze oder Fragen aus der Beratung („Warum Flohsamen es schlimmer machen können“), keine Label-Überschriften.
- **Unvollkommen erlaubt:** eine Anekdote, ein Nebensatz in Klammern, ein „ehrlich gesagt“ – was Menschen beim Schreiben tun.
- **Takeaways und FAQ** im selben Ton: Antworten wie am Telefon, nicht wie im Lehrbuch.
- **Gegenprobe:** Einen Absatz laut gelesen vorstellen – würde Joe das im Podcast so sagen? Wenn nicht, umschreiben.

Das gilt genauso für Video-Sprechertexte (`vo`): gesprochene Sprache, Joe spricht sie selbst ein.

### 1.3 Faktencheck (Pflicht, vor dem Push)

Für jede konkrete Zahl, Studie, Leitlinie oder Produktangabe im Artikel per Websuche/PubMed prüfen:
- Stimmt die Zahl (Stichprobe, Prozent, Jahr, Autor)? → im Text korrigieren, Quelle mit DOI/URL in `sources`.
- Nicht auffindbar? → im Text als „laut Joe/Sabine in der Folge“ oder „noch nicht verifiziert“ kennzeichnen, nicht löschen.
- Übertragbarkeit (Human-/Nagerstudie auf den Hund) in einer *Einordnung*-Zeile am Artikelende benennen.
- Links in `sources` müssen antworten (HEAD 200); Thieme/NAP ggf. Verlags-Shop-URL.

### 1.4 Video-Skript → `video/scripts/<slug>.json` (gleicher Slug wie der Artikel)

Muster: `video/scripts/82-darmschleimhaut-hund-vergessenes-organ.json` und `68-sibo-bam-….json`.
- 8–9 Szenen, Summe `dur` **160–182 s**, Sprechertext (`vo`) gesamt **360–435 Wörter** (~2,4 Wörter/s).
- Szene 1: `title` mit `hosts: true`; letzte Szene: `title` mit `url: "napfgespraeche.de/wissen"`.
- Visual-Typen im Player: `title`, `list` (optional `mode: ok|no`), `stats` (max. 3 Kacheln, kurze Werte), `flow` (3–5 Schritte), `table` (max. 6 Zeilen, 2–3 Spalten), `versus`, `check`, `quote`, `wall` (nur Darmwand).
- `captions`: der `vo`-Text in Zeilen ≤ 95 Zeichen, lückenlos.
- `*kursiv*` = pinker Akzent, `**fett**` = fett. Keine HTML-Tags außer `<small>` in `stats`-Werten.

### 1.5 Rendern, einbetten, prüfen

```bash
python3 video/render.py <slug> --preview          # 1 Standbild je Szene → video/preview/, als Kontaktbogen ansehen (Überlauf? Umbrüche?)
python3 video/render.py <slug>                    # ~4–5 min, → public/videos/<slug>.mp4 + .jpg + .vtt + -sprechertext.md
```

- Im Artikel-Frontmatter `video:\n  duration: <Summe dur>` eintragen (Pflicht, sonst wird nichts eingebettet).
- Aus dem fertigen MP4 zwei Frames ziehen (`ffmpeg -ss 40 … -frames:v 1`) und ansehen: Text abgeschnitten? Zahlenkacheln umgebrochen? → Skript kürzen, betroffene Szene aus `video/tmp/<slug>/` löschen, neu rendern.
- `npm run build` muss ohne Fehler durchlaufen (Content-Schema!).

### 1.6 Commit & Push (löst den FTP-Deploy per GitHub Actions aus)

```bash
git add -A && git commit -m "Wissen: Artikel + Video #73 <Kurztitel>" && git -c push.negotiate=true push
gh api "repos/joepavw/napfgespraeche/actions/runs?per_page=1" --jq '.workflow_runs[0] | "\(.status) \(.conclusion)"'
```

Git-Identität, falls nicht gesetzt: `git config user.name "Joe Rahn"` und die im Repo-Verlauf verwendete Adresse (`git log -1 --format=%ae`).
Commit-Trailer anhängen: `Co-Authored-By: Claude <noreply@anthropic.com>`.

## 2. Abschlussmeldung an Joe (kurz)

Tabelle: Folge · Artikel-URL · Videolänge · Faktencheck-Korrekturen (1 Zeile je Folge). Dann: wie viele Folgen noch offen.
Sprechertexte liegen unter `public/videos/<slug>-sprechertext.md` – Joe vertont später selbst; die Videos laufen bis
dahin ohne Ton; die Untertitel kommen **nicht** aus dem Bild, sondern als WebVTT-Spur (`.vtt`) im Player und sind standardmäßig eingeschaltet (`video.hasAudio` bleibt `false`).

## 3. Stolpersteine

- Hintergrundprozesse sterben nach Ende einer Antwort → Renderings **im Vordergrund** laufen lassen (ein Video je Aufruf, Timeout 600 s).
- Whisper: `faster-whisper` kann MP3 nicht direkt lesen → `episode.py` wandelt nach WAV; dauert ~15 % der Folgenlänge.
- Zahlenkacheln (`stats`): Werte kurz halten (≤ 9 Zeichen), sonst Umbruch.
- Keine Fotos von Dritten, keine Markenlogos ins Video. Nur `public/images/logo.png`, `joe-rahn.jpg`, `sabine.jpg`.

## 4. Folgenseiten (/folgen/<nr>-<slug>/)
Jede Feed-Folge bekommt beim Build automatisch eine Seite mit Player, Shownotes und Transkript. Das Transkript kommt aus
`tools/transcripts/<nr>.txt` – also: **jedes erzeugte Transkript committen**, dann erscheint es nach dem nächsten Deploy auf der
Folgenseite (Schema PodcastEpisode mit `transcript`). Keine Inhalte aus dem Transkript 1:1 in den Wissen-Artikel übernehmen –
der Artikel ist die redaktionelle Ebene, die Folgenseite das Original.

## 5. Bedien-Animationen der Rechner
`public/videos/demo-<energie|calcium|etikett|omega|ration>.mp4` entstehen mit `python3 video/demo.py` (Server auf :4322 mit `dist/`).
Nach Änderungen an einer Rechner-Oberfläche das jeweilige Demo neu aufnehmen: `python3 video/demo.py calcium`.

## 6. Nach dem Push: IndexNow
Sobald der Deploy durch ist (`gh api …/actions/runs` → `completed success`), die neuen Seiten melden:
`python3 tools/indexnow.py https://napfgespraeche.de/wissen/<slug>/ https://napfgespraeche.de/folgen/<slug>/ …`
(ohne Argumente = ganze Sitemap). Google bekommt die Seiten über die Sitemap in der Search Console.
