import { signal } from '@preact/signals';
import type { DB, Owner } from './types';
import { uid, now } from './types';
import { seed } from './seed';

type Kind = keyof DB;
const KINDS: Kind[] = ['clients', 'animals', 'cases', 'findings', 'plans', 'tasks', 'log'];
const empty = (): DB => ({ clients: [], animals: [], cases: [], findings: [], plans: [], tasks: [], log: [] });

export interface Adapter {
  name: 'local' | 'supabase';
  loadAll(): Promise<DB>;
  save<K extends Kind>(kind: K, row: DB[K][number]): Promise<void>;
  remove(kind: Kind, id: string): Promise<void>;
  uploadFile?(path: string, file: File): Promise<string>;
  aiDraft?(payload: unknown): Promise<{ title: string; sections: { title: string; body: string }[] }>;
}

/* ---------- Local (Browser) – Demo-Modus ---------- */
const LS = 'napf-praxis-db-v1';
export const localAdapter: Adapter = {
  name: 'local',
  async loadAll() {
    try { const raw = localStorage.getItem(LS); if (raw) return { ...empty(), ...JSON.parse(raw) }; } catch {}
    const d = seed(); localStorage.setItem(LS, JSON.stringify(d)); return d;
  },
  async save(kind, row) { const d = db.value; const arr = d[kind] as any[]; const i = arr.findIndex((r) => r.id === (row as any).id); if (i >= 0) arr[i] = row; else arr.push(row); localStorage.setItem(LS, JSON.stringify(d)); },
  async remove(kind, id) { const d = db.value; (d[kind] as any[]) = (d[kind] as any[]).filter((r) => r.id !== id); localStorage.setItem(LS, JSON.stringify(d)); },
  async uploadFile(_path, file) { return URL.createObjectURL(file); },
};

/* ---------- Supabase ---------- */
export async function makeSupabaseAdapter(url: string, anon: string): Promise<{ adapter: Adapter; client: any }> {
  const { createClient } = await import('@supabase/supabase-js');
  const sb = createClient(url, anon);
  const adapter: Adapter = {
    name: 'supabase',
    async loadAll() {
      const { data, error } = await sb.from('records').select('kind,data').order('updated_at');
      if (error) throw error;
      const d = empty(); for (const r of data ?? []) (d[r.kind as Kind] as any[]).push(r.data); return d;
    },
    async save(kind, row) {
      const { error } = await sb.from('records').upsert({ id: (row as any).id, kind, data: row, updated_at: now() });
      if (error) throw error;
      const arr = db.value[kind] as any[]; const i = arr.findIndex((r) => r.id === (row as any).id); if (i >= 0) arr[i] = row; else arr.push(row);
    },
    async remove(kind, id) { const { error } = await sb.from('records').delete().eq('id', id); if (error) throw error; (db.value[kind] as any[]) = (db.value[kind] as any[]).filter((r) => r.id !== id); },
    async uploadFile(path, file) {
      const { error } = await sb.storage.from('befunde').upload(path, file, { upsert: true }); if (error) throw error;
      const { data } = await sb.storage.from('befunde').createSignedUrl(path, 60 * 60 * 24 * 365); return data?.signedUrl ?? '';
    },
    async aiDraft(payload) {
      const { data, error } = await sb.functions.invoke('plan-draft', { body: payload }); if (error) throw error; return data;
    },
  };
  return { adapter, client: sb };
}

/* ---------- Reaktiver Zustand ---------- */
export const db = signal<DB>(empty());
export const ready = signal(false);
export const me = signal<Owner>((localStorage.getItem('napf-me') as Owner) || 'joe');
export const mode = signal<'local' | 'supabase'>('local');
let adapter: Adapter = localAdapter;

export function setMe(o: Owner) { me.value = o; localStorage.setItem('napf-me', o); }

export async function init(a?: Adapter) {
  if (a) { adapter = a; mode.value = a.name; }
  db.value = await adapter.loadAll(); ready.value = true;
}
export function bump() { db.value = { ...db.value }; }

export async function put<K extends Kind>(kind: K, row: DB[K][number]) { await adapter.save(kind, row); bump(); }
export async function del(kind: Kind, id: string) { await adapter.remove(kind, id); bump(); }
export async function upload(path: string, file: File) { return adapter.uploadFile ? adapter.uploadFile(path, file) : ''; }
export function canAi() { return !!adapter.aiDraft; }
export async function aiDraft(payload: unknown) { if (!adapter.aiDraft) throw new Error('KI-Entwurf ist erst mit angeschlossener Datenbank verfügbar.'); return adapter.aiDraft(payload); }

export async function log(caseId: string, text: string, who: Owner | 'system' = me.value) {
  await put('log', { id: uid(), caseId, at: now(), who, text });
}

export async function resetDemo() { localStorage.removeItem(LS); await init(); }
