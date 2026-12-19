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
    const m = rawTitle.match(/#\s*(\d+)\s*$/);
    const number = Number.isFinite(fromTag) && fromTag > 0 ? fromTag : m ? Number(m[1]) : null;
    const title = rawTitle.replace(/\s*[-–—]?\s*#\s*\d+\s*$/, '').trim();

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
