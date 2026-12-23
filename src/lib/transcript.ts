/** Lädt beim Build das Transkript einer Folge (tools/transcripts/<n>.txt) und bereitet es als Absätze auf. */
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const FILLERS = /\b(ähm+|äh+|hm+|mhm+)\b[,.]?\s*/gi;

export interface Transcript { paragraphs: string[]; words: number; source: 'feed' | 'whisper' }

export function loadTranscript(episode: number | null): Transcript | null {
  if (!episode) return null;
  const file = resolve(process.cwd(), 'tools/transcripts', `${episode}.txt`);
  if (!existsSync(file)) return null;
  let text = readFileSync(file, 'utf8').replace(/\s+/g, ' ').trim();
  if (text.length < 2000) return null;
  text = text.replace(FILLERS, '').replace(/\s([,.!?])/g, '$1').replace(/\.{2,}/g, '…');
  // Sätze → Absätze von ca. 550–750 Zeichen, bevorzugt an Fragen/Ausrufen umbrechen
  const sentences = text.match(/[^.!?…]+[.!?…]+["“”]?\s*|[^.!?…]+$/g) ?? [text];
  const paragraphs: string[] = []; let cur = '';
  for (const s of sentences) {
    cur += s;
    const long = cur.length > 550, hard = cur.length > 750;
    if ((long && /[?!]\s*$/.test(s)) || hard) { paragraphs.push(cur.trim()); cur = ''; }
  }
  if (cur.trim()) paragraphs.push(cur.trim());
  const words = text.split(/\s+/).length;
  return { paragraphs, words, source: /\s[a-zäöü]+\.\s[a-zäöü]/.test(text.slice(0, 2000)) ? 'whisper' : 'feed' };
}
