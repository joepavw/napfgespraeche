import { h } from 'preact';
import { useState } from 'preact/hooks';
import { db, put, del } from '../store';
import type { Animal, Client } from '../types';
import { STEPS } from '../types';
import { Field, Input, Text, Select, fmtDate, ageOf, go, say, OwnerBadge } from '../ui';
import { serviceName } from './Board';
import { NewCase } from './NewCase';

export function Clients() {
  const d = db.value; const [q, setQ] = useState(''); const [neu, setNeu] = useState(false);
  const list = d.clients.filter((c) => (c.name + ' ' + d.animals.filter((a) => a.clientId === c.id).map((a) => a.name).join(' ')).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name));
  return <div>
    <div class="top"><h1>Kunden & Tiere</h1><div class="row"><input placeholder="Suchen …" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} style="width:240px" /><button class="btn p" onClick={() => setNeu(true)}>+ Neuer Fall / Kunde</button></div></div>
    <div class="card" style="padding:0 6px"><table><thead><tr><th>Kunde</th><th>Tiere</th><th>Offene Fälle</th><th>Kontakt</th><th>Seit</th></tr></thead><tbody>
      {list.map((c) => { const an = d.animals.filter((a) => a.clientId === c.id); const open = d.cases.filter((k) => k.clientId === c.id && (k.status === 'offen' || k.status === 'wartet')); return <tr class="click" onClick={() => go(`/kunde/${c.id}`)}>
        <td><b>{c.name}</b>{c.city && <div class="muted" style="font-size:12px">{c.city}</div>}</td>
        <td>{an.map((a) => <span class="badge" style="margin-right:6px">{a.species === 'dog' ? '🐶' : '🐱'} {a.name}</span>)}</td>
        <td>{open.length ? open.map((k) => <div style="font-size:13px">{serviceName(k.serviceId)} · Schritt {k.step}</div>) : <span class="muted">–</span>}</td>
        <td style="font-size:13px">{c.email}<br />{c.phone}</td><td class="muted">{fmtDate(c.createdAt)}</td></tr>; })}
      {list.length === 0 && <tr><td colSpan={5} class="muted">Keine Treffer.</td></tr>}
    </tbody></table></div>
    {neu && <NewCase onClose={() => setNeu(false)} />}
  </div>;
}

export function ClientView({ id }: { id: string }) {
  const d = db.value; const c = d.clients.find((x) => x.id === id);
  const [neu, setNeu] = useState(false); const [editA, setEditA] = useState<Animal | null>(null);
  if (!c) return <div class="empty">Kunde nicht gefunden.</div>;
  const animals = d.animals.filter((a) => a.clientId === id); const cases = d.cases.filter((k) => k.clientId === id).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const upd = (patch: Partial<Client>) => put('clients', { ...c, ...patch });
  return <div>
    <div class="top"><div><a href="#/kunden" class="muted" style="font-size:13px;text-decoration:none">← Kunden</a><h1>{c.name}</h1></div><div class="row"><button class="btn p" onClick={() => setNeu(true)}>+ Neuer Fall</button><button class="btn" onClick={async () => { if (cases.length) return say('Kunde hat Fälle – zuerst Fälle löschen.'); if (confirm('Kunde löschen?')) { for (const a of animals) await del('animals', a.id); await del('clients', id); go('/kunden'); } }}>Löschen</button></div></div>
    <div class="grid g2">
      <div class="card"><h3>Kontakt</h3>
        <div class="grid g2"><Field label="Name"><Input value={c.name} onInput={(v) => upd({ name: v })} /></Field><Field label="Ort"><Input value={c.city} onInput={(v) => upd({ city: v })} /></Field>
        <Field label="E-Mail"><Input value={c.email} onInput={(v) => upd({ email: v })} type="email" /></Field><Field label="Telefon"><Input value={c.phone} onInput={(v) => upd({ phone: v })} /></Field></div>
        <Field label="Notizen"><Text value={c.notes} onInput={(v) => upd({ notes: v })} /></Field></div>
      <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin-top:0">Tiere</h3><button class="btn s" onClick={() => setEditA({ id: '', clientId: id, name: '', species: 'dog' })}>+ Tier</button></div>
        {animals.map((a) => <div class="li" style="justify-content:space-between"><div><b>{a.species === 'dog' ? '🐶' : '🐱'} {a.name}</b> <span class="muted" style="font-size:13px">{a.breed} · {a.sex === 'm' ? (a.species === 'dog' ? 'Rüde' : 'Kater') : a.sex === 'f' ? (a.species === 'dog' ? 'Hündin' : 'Kätzin') : ''}{a.neutered ? ', kastriert' : ''} · {ageOf(a.birthdate)} · {a.weightKg ? `${a.weightKg} kg` : ''}{a.bcs ? ` · BCS ${a.bcs}` : ''}</span>{a.conditions && <div class="muted" style="font-size:13px">{a.conditions}</div>}</div><button class="btn s" onClick={() => setEditA(a)}>Bearbeiten</button></div>)}
        {animals.length === 0 && <p class="muted">Noch kein Tier angelegt.</p>}</div>
    </div>
    <h2>Fälle</h2>
    <div class="card" style="padding:0 6px"><table><thead><tr><th>Tier</th><th>Leistung</th><th>Schritt</th><th>Status</th><th>Zuständig</th><th>Aktualisiert</th></tr></thead><tbody>
      {cases.map((k) => <tr class="click" onClick={() => go(`/fall/${k.id}`)}><td>{d.animals.find((a) => a.id === k.animalId)?.name}</td><td>{serviceName(k.serviceId)}</td><td>{k.step} · {STEPS[k.step].short}</td><td><span class={`badge ${k.status === 'abgeschlossen' ? 'ok' : k.status === 'wartet' ? 'warn' : ''}`}>{k.status}</span></td><td><OwnerBadge o={k.owner} /></td><td class="muted">{fmtDate(k.updatedAt)}</td></tr>)}
      {cases.length === 0 && <tr><td colSpan={6} class="muted">Noch kein Fall.</td></tr>}
    </tbody></table></div>
    {neu && <NewCase onClose={() => setNeu(false)} clientId={id} />}
    {editA && <AnimalForm a={editA} onClose={() => setEditA(null)} />}
  </div>;
}

export function AnimalForm({ a, onClose }: { a: Animal; onClose: () => void }) {
  const [v, setV] = useState<Animal>({ ...a }); const set = (p: Partial<Animal>) => setV({ ...v, ...p });
  const dog = v.species === 'dog';
  async function save() { if (!v.name.trim()) return say('Name fehlt.'); await put('animals', { ...v, id: v.id || crypto.randomUUID() }); onClose(); }
  return <div class="modal" onClick={(e) => e.target === e.currentTarget && onClose()}><div class="card"><h2 style="margin-top:0">{a.id ? 'Tier bearbeiten' : 'Neues Tier'}</h2>
    <div class="grid g3">
      <Field label="Name"><Input value={v.name} onInput={(x) => set({ name: x })} /></Field>
      <Field label="Tierart"><Select value={v.species} onChange={(x) => set({ species: x as any })} options={[['dog', 'Hund'], ['cat', 'Katze']]} /></Field>
      <Field label="Rasse"><Input value={v.breed} onInput={(x) => set({ breed: x })} /></Field>
      <Field label="Geschlecht"><Select value={v.sex ?? ''} onChange={(x) => set({ sex: (x || undefined) as any })} options={[['', '–'], ['m', dog ? 'Rüde' : 'Kater'], ['f', dog ? 'Hündin' : 'Kätzin']]} /></Field>
      <Field label="Kastriert"><Select value={v.neutered ? 'ja' : 'nein'} onChange={(x) => set({ neutered: x === 'ja' })} options={[['nein', 'nein'], ['ja', 'ja']]} /></Field>
      <Field label="Geburtsdatum"><Input value={v.birthdate} onInput={(x) => set({ birthdate: x })} type="date" /></Field>
      <Field label="Gewicht (kg)"><Input value={v.weightKg} onInput={(x) => set({ weightKg: Number(x) || undefined })} type="number" step="0.1" /></Field>
      <Field label="BCS (1–9)"><Input value={v.bcs} onInput={(x) => set({ bcs: Number(x) || undefined })} type="number" min="1" step="1" /></Field>
      <Field label="Aktivität"><Select value={v.activity ?? 'normal'} onChange={(x) => set({ activity: x as any })} options={[['low', 'wenig (< 1 h)'], ['normal', 'normal (1–3 h)'], ['high', 'sehr aktiv (3–6 h)'], ['work', 'Arbeitshund']]} /></Field>
      {dog && <Field label="Endgewicht (Welpe, kg)"><Input value={v.adultWeightKg} onInput={(x) => set({ adultWeightKg: Number(x) || undefined })} type="number" step="0.5" /></Field>}
    </div>
    <Field label="Aktuelles Futter"><Text value={v.currentFood} onInput={(x) => set({ currentFood: x })} rows={2} /></Field>
    <Field label="Vorerkrankungen / Diagnosen"><Text value={v.conditions} onInput={(x) => set({ conditions: x })} rows={2} /></Field>
    <Field label="Medikamente"><Text value={v.medication} onInput={(x) => set({ medication: x })} rows={2} /></Field>
    <div class="row" style="justify-content:flex-end"><button class="btn" onClick={onClose}>Abbrechen</button><button class="btn p" onClick={save}>Speichern</button></div></div></div>;
}
