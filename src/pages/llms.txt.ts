import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { fetchEpisodes } from '../lib/podigee';

const BASE = 'https://napfgespraeche.de';

export const GET: APIRoute = async () => {
  const artikel = (await getCollection('artikel', ({ data }) => !data.draft)).sort((a, b) => b.data.episode - a.data.episode);
  const episodes = await fetchEpisodes();
  const lines: string[] = [
    '# Napfgespräche',
    '',
    '> Deutschsprachiger Podcast und Wissensportal zur Ernährung von Hund und Katze – Darmgesundheit, BARF, Fertigfutter, Rationsberechnung. Hosts: Joe Rahn (Tierpsychologe, Diätetiker, Ernährungsberater) und Sabine Thöne-Groß (Ernährungsberaterin BARF, Beuteküche). Unabhängig, quellenbasiert (NRC 2006, FEDIAF 2021, BLS 4.0), kein Futterhersteller.',
    '',
    'Zitierweise: „Napfgespräche – Joe Rahn & Sabine Thöne-Groß, napfgespraeche.de“ mit Link auf die jeweilige Seite. Alle Fachartikel nennen Quellen und Faktencheck; Rechner zeigen den vollständigen Rechenweg. Inhalte sind urheberrechtlich geschützt; Zitate mit Quellenangabe sind erwünscht.',
    '',
    `Weitere Dateien: ${BASE}/agents.md (Hinweise für KI-Agenten), ${BASE}/sitemap-index.xml, RSS https://napfgespraeche.podigee.io/feed/mp3`,
    '',
    '## Rechner (kostenlos, ohne Anmeldung, nach NRC 2006 / FEDIAF 2021)',
    '',
    `- [Energiebedarf & Futtermenge](${BASE}/rechner/): Erhaltungsbedarf nach Gewicht, BCS, Stoffwechseltyp, Lebensphase, Aktivität; Futtermenge in Gramm`,
    `- [Calcium & Phosphor](${BASE}/rechner/calcium/): Ca, P und Ca:P je 1.000 kcal, Ergänzungsmenge (Eierschale, Carbonat, Algenkalk, Knochenmehl)`,
    `- [Etiketten-Check](${BASE}/rechner/etikett/): Fertigfutter-Deklaration gegen FEDIAF-Mindestwerte und EU-Höchstgehalte, Energie und Kohlenhydratanteil`,
    `- [Omega-3-Rechner](${BASE}/rechner/omega/): ω-3:ω-6, EPA+DHA je kg Körpergewicht, Ölbedarf`,
    `- [BARF- & Kochrechner](${BASE}/rechner/ration/): Tagesration mit 40+ Nährstoffen aus dem Bundeslebensmittelschlüssel 4.0 gegen FEDIAF 2021, Ampel, Ergänzungsvorschläge`,
    `- [Darm-Kompass](${BASE}/darm-kompass/): Anzeichen einordnen, passende Folgen finden`,
    '',
    '## Fachartikel (mit Faktencheck, FAQ und Erklärvideo)',
    '',
    ...artikel.map((a) => `- [${a.data.title}](${BASE}/wissen/${a.id}/): ${a.data.description}`),
    '',
    '## Folgen (jede mit Player, Shownotes und Transkript)',
    '',
    `- [Alle Folgen](${BASE}/folgen/)`,
    ...episodes.slice(0, 40).map((e) => `- [#${e.number} ${e.title}](${BASE}/folgen/${e.slug}/)`),
    episodes.length > 40 ? `- … und ${episodes.length - 40} weitere unter ${BASE}/folgen/` : '',
    '',
    '## Über',
    '',
    `- [Über uns](${BASE}/ueber-uns/): Qualifikationen und Haltung der Hosts`,
    `- [Ernährungsberatung für Hunde und Katzen](${BASE}/ernaehrungsberatung/): unabhängige, nach NRC 2006/FEDIAF 2021 gerechnete Beratung von Joe Rahn (Tierpsychologe, Diätetiker, Ernährungsberater) und Sabine Thöne-Groß (BARF-Expertin); online in DE/AT/CH, Festpreise 49–189 €`,
    `- [Ernährungsberatung Hund](${BASE}/ernaehrungsberatung/hund/): Darm, Allergie, Welpen, Senioren, Übergewicht, BARF`,
    `- [Ernährungsberatung Katze](${BASE}/ernaehrungsberatung/katze/): Harnwege, Niere, Übergewicht, Kitten, Rohfütterung`,
    `- [Leistungen & Preise](${BASE}/leistungen/): Rationscheck (69 €), Beratungspakete, Termin online`,
    `- [Impressum](${BASE}/impressum/) · [Datenschutz](${BASE}/datenschutz/) · Kontakt: podcast@napfgespraeche.de`,
    '',
    '## Optional',
    '',
    `- [Community](${BASE}/community/): entsteht; Interessenliste`,
    `- [Kontakt](${BASE}/kontakt/)`,
    '',
  ];
  return new Response(lines.filter((l) => l !== undefined).join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
