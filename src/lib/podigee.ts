/**
 * Holt beim Build die neueste Folge aus dem Podigee-RSS-Feed.
 * Fällt der Abruf aus, wird der Fallback aus src/content/site.ts verwendet.
 */
import { XMLParser } from 'fast-xml-parser';

export const FEED_URL = 'https://napfgespraeche.podigee.io/feed/mp3';

export interface Episode {
  number: number | null;
  title: string;
  teaser: string;
  body: string[];       // HTML-Absätze
  topics: string[];     // Stichpunkte („Themen im Gespräch“)
  link: string;         // Episodenseite bei Podigee
  playerSrc: string;    // Embed-URL für den Player
  image?: string;
  pubDate?: string;
  slug: string;         // interne Folgenseite /folgen/<slug>/
  duration: number;     // Sekunden
  audioUrl: string;
  descriptionHtml: string; // bereinigte Shownotes (p, ul, li, a, strong, em, br)
}

export const slugify = (s: string) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');

/** Shownotes-HTML auf sichere Tags reduzieren. */
function sanitize(html: string, teaser = ''): string {
  let h = html.trim();
  // Podigee-Eigenheiten: Untertitel als erste Textzeile, Überschrift „#103 – Titel,“ mitten im Satz, fehlende Leerzeichen nach Satzende
  if (teaser && h.startsWith(teaser)) h = h.slice(teaser.length).trim();
  h = h.replace(/<h[1-6][^>]*>\s*#\s*\d+[^<]*<\/h[1-6]>\s*/gi, '');
  h = h.replace(/(In dieser (?:Folge|Episode|Sendung)),?\s*<\/p>\s*<p>\s*/gi, '$1 ');
  h = h.replace(/([a-zäöüß][.!?])([A-ZÄÖÜ][a-zäöü])/g, '$1 $2');
  return h
    .replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<(\/?)(h[1-6])[^>]*>/gi, '<$1strong>')
    .replace(/<a\s+[^>]*href="(https?:[^"]+)"[^>]*>/gi, '<a href="$1" rel="noopener nofollow" target="_blank">')
    .replace(/<(?!\/?(p|ul|ol|li|a|strong|em|b|i|br)\b)[^>]+>/gi, '')
    .replace(/<(p|li)>\s*<\/\1>/gi, '')
    .trim();
}

function parseDuration(v: unknown): number {
  const s = String(v ?? '').trim(); if (!s) return 0;
  if (/^\d+$/.test(s)) return Number(s);
  const parts = s.split(':').map(Number); return parts.reduce((a, b) => a * 60 + b, 0);
}

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function parseDescription(html: string): { paras: string[]; topics: string[] } {
  // Stichpunkte („Themen im Gespräch“) aus <li> holen
  const topics = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => strip(m[1])).filter(Boolean);
  // Absätze: Listen raus, reine Link-Absätze (Produktlinks) raus, Listen-Überschriften („…:“) raus
  const paras = html
    .replace(/<ul[\s\S]*?<\/ul>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .split(/<\/p>|\n{2,}|\n/i)
    .filter((part) => !/<a\s/i.test(part) || strip(part.replace(/<a[\s\S]*?<\/a>/gi, '')).length > 40)
    .map(strip)
    .filter((t) => t && !/[:：]$/.test(t));
  return { paras: paras.slice(0, 3).map(esc), topics: topics.slice(0, 6).map(esc) };
}

export async function fetchEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch(FEED_URL, { headers: { 'user-agent': 'napfgespraeche-site-build' } });
    if (!res.ok) throw new Error(`Feed ${res.status}`);
    const xml = await res.text();
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
    const doc = parser.parse(xml);
    const items = doc?.rss?.channel?.item;
    const list = Array.isArray(items) ? items : items ? [items] : [];
    return list.flatMap((item) => {

    const rawTitle: string = String(item.title ?? '').trim();
    // Folgennummer: itunes:episode oder "… - #109" im Titel
    const fromTag = Number(item['itunes:episode']);
    const m = rawTitle.match(/#\s*(\d+)\s*$/) || rawTitle.match(/^#\s*(\d+)/);
    const number = Number.isFinite(fromTag) && fromTag > 0 ? fromTag : m ? Number(m[1]) : null;
    const title = rawTitle.replace(/\s*[-–—]?\s*#\s*\d+\s*$/, '').replace(/^#\s*\d+\s*[-–—:]?\s*/, '').trim();

    const link: string = String(item.link ?? '').trim().replace(/\/+$/, '');
    const descHtml: string = String(item['content:encoded'] ?? item.description ?? item['itunes:summary'] ?? '');
    const { paras, topics } = parseDescription(descHtml);
    const teaser = strip(String(item['itunes:subtitle'] ?? '')) || paras[0] || '';
    const body = paras.filter((t) => t !== esc(teaser));
    const image = item['itunes:image']?.['@_href'] as string | undefined;

    if (!title || !/^https:\/\/napfgespraeche\.podigee\.io\//.test(link)) return [];
    if (item.pubDate && Date.parse(item.pubDate) > Date.now()) return [];
    return [{
      number,
      title,
      teaser,
      body,
      topics,
      link,
      playerSrc: link ? `${link}/embed?context=external` : '',
      image,
      pubDate: item.pubDate,
      slug: `${number ?? 'folge'}-${slugify(title)}`,
      duration: parseDuration(item['itunes:duration']),
      audioUrl: String(item.enclosure?.['@_url'] ?? '').split('?')[0],
      descriptionHtml: sanitize(descHtml, strip(String(item['itunes:subtitle'] ?? ''))),
    }];
    }).sort((a,b) => (Date.parse(b.pubDate || '') || 0) - (Date.parse(a.pubDate || '') || 0));
  } catch (err) {
    console.warn('[podigee] Feed nicht erreichbar, nutze Fallback:', (err as Error).message);
    return [];
  }
}

export async function fetchLatestEpisode(): Promise<Episode | null> {
  return (await fetchEpisodes())[0] ?? null;
}
