import { h } from 'preact';
import { useState } from 'preact/hooks';
import { db, put, del, log, me, upload } from '../store';
import { STEPS, OWNERS, uid, now, type Case, type CaseStep, type Finding, type FindingValue, type Plan } from '../types';
import { anamnesis, findingTemplates, planTemplates } from '../forms';
import { Field, Input, Text, Select, fmtDate, ageOf, go, say, OwnerBadge, Modal } from '../ui';
import { serviceName } from './Board';
import { AnimalForm } from './Clients';
import { services } from '../../content/leistungen';

type Tab = 'anamnese' | 'befunde' | 'plan' | 'aufgaben' | 'verlauf';

export function CaseView({ id, tab: initial }: { id: string; tab?: string }) {
  const d = db.value; const k = d.cases.find((x) => x.id === id);
  const [tab, setTab] = useState<Tab>((initial as Tab) || 'anamnese');
  const [editA, setEditA] = useState(false);
  if (!k) return <div class="empty">Fall nicht gefunden.</div>;
  const a = d.animals.find((x) => x.id === k.animalId)!; const c = d.clients.find((x) => x.id === k.clientId)!;
  const svc = services.find((s) => s.id === k.serviceId);
  const upd = async (patch: Partial<Case>, note?: string) => { await put('cases', { ...k, ...patch, updatedAt: now() }); if (note) await log(k.id, note); };
  const plans = d.plans.filter((p) => p.caseId === id).sort((x, y) => y.version - x.version);

  async function setStep(s: CaseStep) { if (s === k!.step) return; await upd({ step: s }, `→ Schritt ${s}: ${STEPS[s].title}`); }

  return <div>
    <div class="top">
      <div><a href={`#/kunde/${c.id}`} class="muted" style="font-size:13px;text-decoration:none">← {c.name}</a>
        <h1>{a.species === 'dog' ? '🐶' : '🐱'} {a.name} <span class="muted" style="font-weight:400;font-size:18px">· {serviceName(k.serviceId)}</span></h1>
        <div class="row" style="margin-top:6px;font-size:13px"><OwnerBadge o={k.owner} /><span class="muted">{a.breed}{a.sex ? ` · ${a.sex === 'm' ? (a.species === 'dog' ? 'Rüde' : 'Kater') : (a.species === 'dog' ? 'Hündin' : 'Kätzin')}` : ''}{a.neutered ? ', kastriert' : ''} · {ageOf(a.birthdate)} · {a.weightKg ? `${a.weightKg} kg` : 'Gewicht fehlt'}{a.bcs ? ` · BCS ${a.bcs}` : ''}</span><button class="btn s ghost" onClick={() => setEditA(true)}>Tierdaten</button></div></div>
      <div class="row">
        <Select value={k.owner} onChange={(v) => upd({ owner: v as any }, `Zuständig: ${OWNERS[v as 'joe']}`)} options={[['joe', 'Joe'], ['sabine', 'Sabine']]} />
        <Select value={k.status} onChange={(v) => upd({ status: v as any }, `Status: ${v}`)} options={[['offen', 'offen'], ['wartet', 'wartet auf Halter/Labor'], ['abgeschlossen', 'abgeschlossen'], ['abgebrochen', 'abgebrochen']]} />
        <button class="btn s ghost" onClick={async () => { if (confirm('Fall mit Befunden, Plänen und Aufgaben löschen?')) { for (const f of d.findings.filter((x) => x.caseId === id)) await del('findings', f.id); for (const p of plans) await del('plans', p.id); for (const t of d.tasks.filter((x) => x.caseId === id)) await del('tasks', t.id); await del('cases', id); go('/'); } }}>Löschen</button>
      </div>
    </div>

    <div class="steps">{([1, 2, 3] as CaseStep[]).map((s) => <div class={s < k.step ? 'done' : s === k.step ? 'on' : ''} onClick={() => setStep(s)} title={STEPS[s].hint}><span class="n">{s < k.step ? '✓' : s}</span><span><b>{STEPS[s].title}</b><br /><span style="font-size:12px">{STEPS[s].hint}</span></span></div>)}</div>

    <div class="grid g3" style="margin-top:14px">
      <Field label="Termin"><Input type="datetime-local" value={k.appointmentAt ? k.appointmentAt.slice(0, 16) : ''} onInput={(v) => upd({ appointmentAt: v ? new Date(v).toISOString() : undefined })} /></Field>
      <Field label="Calendly / Zoom-Link"><Input value={k.calendlyUrl} onInput={(v) => upd({ calendlyUrl: v })} placeholder="https://…" /></Field>
      <Field label="Leistung"><Select value={k.serviceId} onChange={(v) => upd({ serviceId: v })} options={services.filter((s) => s.id !== 'fachhandel').map((s) => [s.id, s.title])} /></Field>
    </div>
    {svc && <p class="muted" style="font-size:13px;margin:-4px 0 10px">Enthalten: {svc.includes.join(' · ')}</p>}

    <div class="tabs">{(['anamnese', 'befunde', 'plan', 'aufgaben', 'verlauf'] as Tab[]).map((t) => <button class={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{{ anamnese: '1 · Anamnese', befunde: `2 · Befunde (${d.findings.filter((f) => f.caseId === id).length})`, plan: `3 · Plan (${plans.length})`, aufgaben: `Aufgaben (${d.tasks.filter((t) => t.caseId === id && !t.done).length})`, verlauf: 'Verlauf' }[t]}</button>)}</div>

    {tab === 'anamnese' && <Anamnese k={k} upd={upd} />}
    {tab === 'befunde' && <Findings k={k} />}
    {tab === 'plan' && <Plans k={k} plans={plans} />}
    {tab === 'aufgaben' && <Tasks caseId={id} />}
    {tab === 'verlauf' && <div class="log" style="margin-top:10px">{d.log.filter((l) => l.caseId === id).sort((x, y) => y.at.localeCompare(x.at)).map((l) => <div><small>{fmtDate(l.at, true)} · {l.who === 'system' ? 'System' : OWNERS[l.who]}</small>{l.text}</div>)}</div>}
    {editA && <AnimalForm a={a} onClose={() => setEditA(false)} />}
  </div>;
}

/* ---------------- Schritt 1: Anamnese ---------------- */
function Anamnese({ k, upd }: { k: Case; upd: (p: Partial<Case>, n?: string) => Promise<void> }) {
  const d = db.value; const a = d.animals.find((x) => x.id === k.animalId)!;
  const set = (key: string, v: string) => upd({ anamnesis: { ...k.anamnesis, [key]: v } });
  const filled = Object.values(k.anamnesis).filter(Boolean).length; const total = anamnesis.reduce((n, g) => n + g.questions.length, 0);
  return <div>
    <div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">Kurzfassung der Erstberatung</h3>
      <Text value={k.summary} onInput={(v) => upd({ summary: v })} placeholder="Was ist los, was ist die Arbeitshypothese, was wurde veranlasst? (geht später als Protokoll an den Halter)" rows={4} />
      <div class="row" style="justify-content:space-between;margin-top:8px"><span class="muted" style="font-size:13px">Fragebogen: {filled} von {total} Feldern ausgefüllt</span>{k.step === 1 && <button class="btn p s" onClick={() => upd({ step: 2 }, '→ Schritt 2: Analyse & Befunde')}>Anamnese abschließen → Schritt 2</button>}</div></div>
    <div class="grid g2">{anamnesis.map((g) => <div class="card"><h3 style="margin-top:0">{g.title}</h3>
      {g.questions.filter((q) => !q.only || q.only.includes(a.species)).map((q) => <Field label={q.label} hint={q.hint}>
        {q.type === 'long' ? <Text value={k.anamnesis[q.key]} onInput={(v) => set(q.key, v)} rows={3} />
          : q.type === 'select' ? <Select value={k.anamnesis[q.key] ?? ''} onChange={(v) => set(q.key, v)} options={[['', '–'], ...(q.options ?? []).map((o) => [o, o] as [string, string])]} />
          : q.type === 'yesno' ? <Select value={k.anamnesis[q.key] ?? ''} onChange={(v) => set(q.key, v)} options={[['', '–'], ['ja', 'ja'], ['nein', 'nein'], ['unklar', 'unklar']]} />
          : <Input value={k.anamnesis[q.key]} onInput={(v) => set(q.key, v)} />}
      </Field>)}
    </div>)}</div>
  </div>;
}

/* ---------------- Schritt 2: Befunde ---------------- */
function Findings({ k }: { k: Case }) {
  const d = db.value; const list = d.findings.filter((f) => f.caseId === k.id).sort((x, y) => y.date.localeCompare(x.date));
  const [edit, setEdit] = useState<Finding | null>(null);
  const blank = (kind: Finding['kind']): Finding => ({ id: '', caseId: k.id, kind, date: new Date().toISOString().slice(0, 10), title: kind === 'kot' ? 'Kotprofil' : kind === 'blut' ? 'Blutbild' : 'Befund', values: kind === 'sonstiges' ? [] : findingTemplates[kind].map((t) => ({ key: t.key, label: t.label, value: '', unit: t.unit, ref: t.ref })) });
  return <div>
    <div class="row" style="margin-bottom:12px"><button class="btn p s" onClick={() => setEdit(blank('kot'))}>+ Kotprofil</button><button class="btn p s" onClick={() => setEdit(blank('blut'))}>+ Blutbild</button><button class="btn s" onClick={() => setEdit(blank('sonstiges'))}>+ Sonstiger Befund / Datei</button>
      {k.step === 2 && <button class="btn s" style="margin-left:auto" onClick={async () => { await put('cases', { ...k, step: 3, updatedAt: now() }); await log(k.id, '→ Schritt 3: Plan & Begleitung'); }}>Analyse abgeschlossen → Schritt 3</button>}</div>
    {list.length === 0 && <div class="empty">Noch keine Befunde. Werte eintragen oder Datei anhängen – im Plan-Editor stehen sie dann der KI und dir zur Verfügung.</div>}
    {list.map((f) => <div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><div><b>{f.title}</b> <span class="muted" style="font-size:13px">· {fmtDate(f.date)}{f.lab ? ` · ${f.lab}` : ''}</span></div><div class="row"><button class="btn s" onClick={() => setEdit(f)}>Bearbeiten</button><button class="btn s ghost" onClick={() => confirm('Befund löschen?') && del('findings', f.id)}>✕</button></div></div>
      <div class="vals" style="margin-top:10px">{f.values.filter((v) => v.value).map((v) => <div class={`val ${v.flag ?? ''}`}>{v.label}<b>{v.value}{v.unit ? ` ${v.unit}` : ''}</b>{v.ref && <span class="muted">Ref. {v.ref}</span>}</div>)}</div>
      {f.note && <p class="muted" style="margin:10px 0 0;font-size:13px">{f.note}</p>}
      {f.fileUrl && <a class="btn s" style="margin-top:10px" href={f.fileUrl} target="_blank">📎 {f.fileName ?? 'Datei öffnen'}</a>}
    </div>)}
    {edit && <FindingForm f={edit} onClose={() => setEdit(null)} />}
  </div>;
}

function FindingForm({ f, onClose }: { f: Finding; onClose: () => void }) {
  const [v, setV] = useState<Finding>({ ...f, values: f.values.map((x) => ({ ...x })) }); const [busy, setBusy] = useState(false);
  const setVal = (i: number, p: Partial<FindingValue>) => { const vals = v.values.slice(); vals[i] = { ...vals[i], ...p }; setV({ ...v, values: vals }); };
  async function save() {
    const id = v.id || uid(); await put('findings', { ...v, id });
    if (!f.id) await log(v.caseId, `Befund eingetragen: ${v.title} (${v.values.filter((x) => x.value).map((x) => `${x.label} ${x.value}`).slice(0, 4).join(', ')})`);
    onClose();
  }
  async function file(e: Event) { const fl = (e.target as HTMLInputElement).files?.[0]; if (!fl) return; setBusy(true); try { const url = await upload(`${v.caseId}/${Date.now()}-${fl.name}`, fl); setV({ ...v, fileName: fl.name, fileUrl: url }); } catch (err: any) { say('Upload fehlgeschlagen: ' + err.message); } setBusy(false); }
  return <Modal title={f.id ? 'Befund bearbeiten' : 'Befund erfassen'} onClose={onClose} wide>
    <div class="grid g3"><Field label="Bezeichnung"><Input value={v.title} onInput={(x) => setV({ ...v, title: x })} /></Field><Field label="Datum"><Input type="date" value={v.date} onInput={(x) => setV({ ...v, date: x })} /></Field><Field label="Labor"><Input value={v.lab} onInput={(x) => setV({ ...v, lab: x })} /></Field></div>
    {v.values.length > 0 && <table style="margin-bottom:12px"><thead><tr><th>Parameter</th><th>Wert</th><th>Einheit</th><th>Referenz</th><th>Bewertung</th></tr></thead><tbody>
      {v.values.map((x, i) => <tr><td>{x.label}</td><td><input value={x.value} onInput={(e) => setVal(i, { value: (e.target as HTMLInputElement).value })} style="width:110px" /></td><td class="muted">{x.unit}</td><td><input value={x.ref ?? ''} onInput={(e) => setVal(i, { ref: (e.target as HTMLInputElement).value })} style="width:120px" /></td>
        <td><select value={x.flag ?? ''} onChange={(e) => setVal(i, { flag: ((e.target as HTMLSelectElement).value || undefined) as any })}><option value="">–</option><option value="ok">unauffällig</option><option value="low">niedrig</option><option value="high">erhöht</option></select></td></tr>)}
    </tbody></table>}
    <div class="row" style="margin-bottom:10px"><button class="btn s" onClick={() => setV({ ...v, values: [...v.values, { key: 'x' + Date.now(), label: 'Weiterer Parameter', value: '' }] })}>+ Parameter</button>
      <label class="btn s">{busy ? 'lädt …' : '📎 Datei anhängen (PDF/Bild)'}<input type="file" style="display:none" onChange={file} accept=".pdf,image/*" /></label>{v.fileName && <span class="muted" style="font-size:13px">{v.fileName}</span>}</div>
    {v.values.some((x) => x.label === 'Weiterer Parameter') && <p class="muted" style="font-size:12px">Bezeichnung der neuen Parameter: einfach im Feld „Parameter“ oben überschreiben.</p>}
    <Field label="Notiz / Beurteilung"><Text value={v.note} onInput={(x) => setV({ ...v, note: x })} /></Field>
    <div class="row" style="justify-content:flex-end"><button class="btn" onClick={onClose}>Abbrechen</button><button class="btn p" onClick={save}>Speichern</button></div>
  </Modal>;
}

/* ---------------- Schritt 3: Pläne ---------------- */
function Plans({ k, plans }: { k: Case; plans: Plan[] }) {
  const [tpl, setTpl] = useState('darm');
  async function create() {
    const t = planTemplates[tpl]; const a = db.value.animals.find((x) => x.id === k.animalId)!;
    const p: Plan = { id: uid(), caseId: k.id, version: (plans[0]?.version ?? 0) + 1, status: 'entwurf', title: `${t.title} für ${a.name}`, sections: t.sections(), createdBy: me.value, createdAt: now(), updatedAt: now() };
    await put('plans', p); if (k.step < 3) await put('cases', { ...k, step: 3, updatedAt: now() }); await log(k.id, `Planentwurf v${p.version} angelegt (Vorlage ${t.label})`); go(`/plan/${p.id}`);
  }
  const badge = (s: Plan['status']) => s === 'freigegeben' ? 'ok' : s === 'versendet' ? 'ok' : s === 'in_pruefung' ? 'warn' : '';
  return <div>
    <div class="card" style="margin-bottom:14px"><div class="row"><Select value={tpl} onChange={setTpl} options={Object.entries(planTemplates).map(([id, t]) => [id, t.label])} /><button class="btn p" onClick={create}>+ Neuen Plan anlegen</button><span class="muted" style="font-size:13px">Energiebedarf, Befunde und Anamnese werden im Editor eingeblendet; der KI-Entwurf nutzt sie als Grundlage.</span></div></div>
    {plans.length === 0 && <div class="empty">Noch kein Plan.</div>}
    {plans.map((p) => <a class="cc" href={`#/plan/${p.id}`}><b>{p.title} <span class="muted" style="font-weight:400">v{p.version}</span></b><div class="m"><span class={`badge ${badge(p.status)}`}>{p.status.replace('_', ' ')}</span><OwnerBadge o={p.createdBy} /><span>{fmtDate(p.updatedAt, true)}</span>{p.energy && <span>{p.energy.kcal} kcal/Tag</span>}{p.aiDraft && <span class="badge acc">KI-Entwurf</span>}</div></a>)}
  </div>;
}

/* ---------------- Aufgaben ---------------- */
export function Tasks({ caseId }: { caseId?: string }) {
  const d = db.value; const [t, setT] = useState(''); const [due, setDue] = useState(''); const [owner, setOwner] = useState(me.value);
  const list = d.tasks.filter((x) => !caseId || x.caseId === caseId).sort((a, b) => Number(a.done) - Number(b.done) || (a.due ?? '9').localeCompare(b.due ?? '9'));
  const today = new Date().toISOString().slice(0, 10);
  async function add() { if (!t.trim()) return; await put('tasks', { id: uid(), caseId, title: t.trim(), owner, due: due || undefined, done: false, createdAt: now() }); setT(''); setDue(''); }
  return <div>
    <div class="card" style="margin-bottom:12px"><div class="row"><input value={t} placeholder="Neue Aufgabe …" onInput={(e) => setT((e.target as HTMLInputElement).value)} onKeyDown={(e) => e.key === 'Enter' && add()} style="flex:1;min-width:220px" /><input type="date" value={due} onInput={(e) => setDue((e.target as HTMLInputElement).value)} style="width:160px" /><Select value={owner} onChange={(v) => setOwner(v as any)} options={[['joe', 'Joe'], ['sabine', 'Sabine']]} /><button class="btn p" onClick={add}>Hinzufügen</button></div></div>
    <div class="list">{list.map((x) => { const k = x.caseId ? d.cases.find((c) => c.id === x.caseId) : null; const a = k ? d.animals.find((y) => y.id === k.animalId) : null; return <div class={`li ${x.done ? 'done' : ''}`}>
      <input type="checkbox" checked={x.done} onChange={() => put('tasks', { ...x, done: !x.done })} />
      <div style="flex:1"><div>{x.title}</div><div class="muted" style="font-size:12px">{x.due && <span class={!x.done && x.due < today ? 'badge bad' : ''}>fällig {fmtDate(x.due)}</span>} {!caseId && a && <a href={`#/fall/${k!.id}`}>· {a.name}</a>}</div></div>
      <OwnerBadge o={x.owner} /><button class="btn s ghost" onClick={() => del('tasks', x.id)}>✕</button></div>; })}
      {list.length === 0 && <div class="empty">Keine Aufgaben.</div>}</div>
  </div>;
}
