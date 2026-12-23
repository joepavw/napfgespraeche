import { h, type ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { signal } from '@preact/signals';
import type { Owner } from './types';
import { OWNERS } from './types';

export const route = signal(location.hash.slice(1) || '/');
window.addEventListener('hashchange', () => { route.value = location.hash.slice(1) || '/'; });
export const go = (p: string) => { location.hash = p; };

export const toast = signal('');
let tt: any; export function say(msg: string) { toast.value = msg; clearTimeout(tt); tt = setTimeout(() => (toast.value = ''), 2600); }

export const fmtDate = (iso?: string, withTime = false) => iso ? new Date(iso).toLocaleDateString('de-DE', withTime ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' } : { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–';
export const ageOf = (birth?: string) => { if (!birth) return ''; const d = (Date.now() - new Date(birth).getTime()) / 864e5; return d < 365 ? `${Math.round(d / 30)} Mon.` : `${(d / 365).toFixed(1).replace('.', ',')} J.`; };

export function Field({ label, hint, children }: { label: string; hint?: string; children: ComponentChildren }) {
  return <div class="field"><label>{label}</label>{children}{hint && <small>{hint}</small>}</div>;
}
export function Input(p: { value?: string | number; onInput: (v: string) => void; type?: string; placeholder?: string; step?: string; min?: string }) {
  return <input type={p.type ?? 'text'} value={p.value ?? ''} placeholder={p.placeholder} step={p.step} min={p.min} onInput={(e) => p.onInput((e.target as HTMLInputElement).value)} />;
}
export function Text(p: { value?: string; onInput: (v: string) => void; placeholder?: string; rows?: number }) {
  return <textarea value={p.value ?? ''} placeholder={p.placeholder} rows={p.rows} onInput={(e) => p.onInput((e.target as HTMLTextAreaElement).value)} />;
}
export function Select(p: { value?: string; onChange: (v: string) => void; options: [string, string][] }) {
  return <select value={p.value ?? ''} onChange={(e) => p.onChange((e.target as HTMLSelectElement).value)}>{p.options.map(([v, l]) => <option value={v}>{l}</option>)}</select>;
}
export function OwnerBadge({ o }: { o: Owner }) { return <span class={`badge ${o}`}>{OWNERS[o]}</span>; }

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ComponentChildren; wide?: boolean }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return <div class="modal" onClick={(e) => e.target === e.currentTarget && onClose()}><div class="card" style={wide ? 'width:min(980px,100%)' : ''}><div class="top"><h2 style="margin:0">{title}</h2><button class="btn s ghost" onClick={onClose}>✕</button></div>{children}</div></div>;
}

/** Debounced auto-save helper: returns [draft, setDraft] and calls save 600 ms after last change */
export function useDraft<T>(initial: T, save: (v: T) => void) {
  const [v, setV] = useState(initial);
  useEffect(() => { if (v === initial) return; const t = setTimeout(() => save(v), 600); return () => clearTimeout(t); }, [v]);
  return [v, setV] as const;
}
