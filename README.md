# Napfgespräche – Website

Astro-Seite zum Podcast „Napfgespräche“. Jeder Push auf `main` baut die Seite und lädt sie per FTP zu All-Inkl hoch – **das Zielverzeichnis wird dabei komplett überschrieben** (alles, was nicht aus dem Build stammt, wird gelöscht).

## Einmalig: GitHub-Secrets anlegen

Repo → Settings → Secrets and variables → Actions → *New repository secret*:

| Secret         | Wert (aus dem All-Inkl KAS → FTP)                      |
|-------------------|--------------------------------------------------------|
| `FTP_SERVER`      | z. B. `w01abcde.kasserver.com`                         |
| `FTP_USERNAME`    | FTP-Benutzer, z. B. `f0123456`                         |
| `FTP_PASSWORD`    | FTP-Passwort                                           |


Danach: Actions → „Build & Deploy“ → *Run workflow* (oder einfach pushen).

## Lokal arbeiten

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Ergebnis in dist/
```

## Inhalte pflegen

- **Aktuelle Folge:** kommt automatisch beim Build aus dem Podigee-Feed (`src/lib/podigee.ts`). Der Workflow läuft zusätzlich täglich um 06:17 Uhr, damit neue Folgen ohne Push erscheinen. `episode` in `site.ts` ist nur der Fallback, falls der Feed nicht erreichbar ist.
- **Schritte, FAQ, Lebensphasen, Quellen:** `src/content/site.ts`
- **Bilder:** `public/images/` – `hero.svg`, `joe-rahn.svg`, `sabine.svg`, `logo.svg` sind Platzhalter; echte Fotos als JPG/WebP ablegen und die Dateinamen in `src/pages/index.astro` bzw. `src/layouts/Base.astro` anpassen
- **Unterseiten:** `src/pages/*.astro` (Über uns, Blog, Kontakt, Impressum, Datenschutz sind noch Platzhalter)
- **Farben & Schrift:** `src/styles/global.css`
