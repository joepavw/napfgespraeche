import { h } from 'preact';
import { useState } from 'preact/hooks';
import { db, put, del, log, me, canAi, aiDraft } from '../store';
import { OWNERS, uid, now, type Plan, type PlanStatus } from '../types';
import { computeEnergy, energyFromAnalysis, type EnergyInput } from '../../lib/energy';
import { anamnesis } from '../forms';
import { Field, Input, Text, Select, fmtDate, go, say, OwnerBadge, Modal } from '../ui';
import { serviceName } from './Board';

export function PlanEditor({ id, print }: { id: string; print?: boolean }) {
  const d = db.value; const p = d.plans.find((x) => x.id === id);
  if (!p) return <div class="empty">Plan nicht gefunden.</div>;
  const k = d.cases.find((x) => x.id === p.caseId)!; const a = d.animals.find((x) => x.id === k.animalId)!; const c = d.clients.find((x) => x.id === k.clientId)!;
  const findings = d.findings.filter((f) => f.caseId === k.id);
  const [calc, setCalc] = useState(false); const [ctx, setCtx] = useState(false); const [busy, setBusy] = useState(false);
  const upd = (patch: Partial<Plan>) => put('plans', { ...p, ...patch, updatedAt: now() });
  const setSec = (i: number, patch: Partial<Plan['sections'][number]>) => { const s = p.sections.slice(); s[i] = { ...s[i], ...patch }; upd({ sections: s }); };
  const move = (i: number, dir: -1 | 1) => { const s = p.sections.slice(); const j = i + dir; if (j < 0 || j >= s.length) return; [s[i], s[j]] = [s[j], s[i]]; upd({ sections: s }); };

  if (print) return <PlanPrint p={p} />;

  async function status(s: PlanStatus) {
    await upd({ status: s }); await log(k.id, `Plan v${p!.version}: ${s.replace('_', ' ')} (${OWNERS[me.value]})`);
    if (s === 'in_pruefung') { const other = p!.createdBy === 'joe' ? 'sabine' : 'joe'; await put('tasks', { id: uid(), caseId: k.id, title: `Plan v${p!.version} für ${a.name} prüfen`, owner: other, due: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), done: false, createdAt: now() }); say(`Prüfaufgabe für ${OWNERS[other]} angelegt.`); }
  }
  async function newVersion() { const n: Plan = { ...p!, id: uid(), version: p!.version + 1, status: 'entwurf', createdBy: me.value, createdAt: now(), updatedAt: now(), sections: p!.sections.map((s) => ({ ...s, id: uid() })), aiDraft: false }; await put('plans', n); await log(k.id, `Plan v${n.version} als Kopie von v${p!.version} angelegt`); go(`/plan/${n.id}`); }

  async function draft() {
    if (!canAi()) return say('KI-Entwurf ist verfügbar, sobald die Datenbank angeschlossen ist.');
    setBusy(true);
    try {
      const payload = { animal: a, client: { name: c.name }, service: serviceName(k.serviceId), summary: k.summary, anamnesis: anamnesis.flatMap((g) => g.questions).filter((q) => k.anamnesis[q.key]).map((q) => ({ q: q.label, a: k.anamnesis[q.key] })), findings: findings.map((f) => ({ title: f.title, date: f.date, values: f.values.filter((v) => v.value), note: f.note })), energy: p!.energy, template: { title: p!.title, sections: p!.sections.map((s) => s.title) }, author: OWNERS[me.value] };
      const res = await aiDraft(payload);
      await upd({ sections: res.sections.map((s) => ({ id: uid(), title: s.title, body: s.body })), title: res.title || p!.title, aiDraft: true });
      await log(k.id, `KI-Entwurf für Plan v${p!.version} erzeugt – muss geprüft werden`); say('Entwurf erzeugt. Bitte jeden Abschnitt fachlich prüfen.');
    } catch (e: any) { say('KI-Entwurf fehlgeschlagen: ' + (e.message ?? e)); }
    setBusy(false);
  }

  const locked = p.status === 'freigegeben' || p.status === 'versendet';
  return <div>
    <div class="top"><div><a href={`#/fall/${k.id}?tab=plan`} class="muted" style="font-size:13px;text-decoration:none">← Fall {a.name} · {serviceName(k.serviceId)}</a><h1><input value={p.title} onInput={(e) => upd({ title: (e.target as HTMLInputElement).value })} style="font-size:24px;font-weight:700;background:transparent;border-color:transparent;padding:0;width:100%" disabled={locked} /></h1>
      <div class="row" style="margin-top:6px;font-size:13px"><span class={`badge ${locked ? 'ok' : p.status === 'in_pruefung' ? 'warn' : ''}`}>v{p.version} · {p.status.replace('_', ' ')}</span><OwnerBadge o={p.createdBy} /><span class="muted">{fmtDate(p.updatedAt, true)}</span>{p.aiDraft && <span class="badge acc">KI-Entwurf – geprüft?</span>}</div></div>
      <div class="row">
        <button class="btn s" onClick={() => setCtx(true)}>Anamnese & Befunde</button>
        <button class="btn s" onClick={() => setCalc(true)} disabled={locked}>⚖ Energiebedarf</button>
        <button class="btn s" onClick={draft} disabled={locked || busy} title={canAi() ? '' : 'erst mit Datenbank'}>{busy ? 'denkt …' : '✨ KI-Entwurf'}</button>
        <a class="btn s" href={`#/plan/${p.id}/druck`}>🖨 Vorschau / PDF</a>
        {p.status === 'entwurf' && <button class="btn p s" onClick={() => status('in_pruefung')}>Zur Prüfung geben</button>}
        {p.status === 'in_pruefung' && <><button class="btn s" onClick={() => status('entwurf')}>Zurück an Entwurf</button><button class="btn p s" onClick={() => status('freigegeben')}>Freigeben</button></>}
        {p.status === 'freigegeben' && <button class="btn p s" onClick={() => status('versendet')}>Als versendet markieren</button>}
        {locked && <button class="btn s" onClick={newVersion}>Neue Version</button>}
        <button class="btn s ghost" onClick={async () => { if (confirm('Plan löschen?')) { await del('plans', p.id); go(`/fall/${k.id}?tab=plan`); } }}>✕</button>
      </div></div>

    {p.energy && <div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Energiebedarf</h3><button class="btn s ghost" onClick={() => setCalc(true)} disabled={locked}>neu rechnen</button></div>
      <div class="grid g3" style="margin-top:10px"><div class="tile"><div class="v">{p.energy.kcal.toLocaleString('de-DE')}</div><div class="l">kcal/Tag</div></div><div class="tile"><div class="v">{p.energy.gramsPerDay ? p.energy.gramsPerDay.toLocaleString('de-DE') : '–'}</div><div class="l">g Futter/Tag</div></div><div class="tile"><div class="v">{p.energy.weight.toLocaleString('de-DE', { maximumFractionDigits: 1 })}</div><div class="l">kg Rechengewicht</div></div></div>
      <details style="margin-top:10px"><summary class="muted" style="cursor:pointer;font-size:13px">Rechenweg</summary><ol style="font-size:13px;color:var(--muted)">{p.energy.steps.map((s) => <li>{s}</li>)}</ol>{p.energy.notes.map((n) => <p style="font-size:13px">{n}</p>)}</details></div>}

    {p.sections.map((s, i) => <div class="sec"><input value={s.title} onInput={(e) => setSec(i, { title: (e.target as HTMLInputElement).value })} disabled={locked} />
      <Text value={s.body} onInput={(v) => setSec(i, { body: v })} rows={6} />
      {!locked && <div class="row" style="margin-top:6px"><button class="btn s ghost" onClick={() => move(i, -1)}>↑</button><button class="btn s ghost" onClick={() => move(i, 1)}>↓</button><button class="btn s ghost" onClick={() => upd({ sections: p.sections.filter((_, j) => j !== i) })}>Abschnitt löschen</button></div>}</div>)}
    {!locked && <button class="btn" onClick={() => upd({ sections: [...p.sections, { id: uid(), title: 'Neuer Abschnitt', body: '' }] })}>+ Abschnitt</button>}

    {calc && <EnergyModal p={p} onClose={() => setCalc(false)} />}
    {ctx && <Modal title={`Anamnese & Befunde · ${a.name}`} onClose={() => setCtx(false)} wide>
      {k.summary && <p><b>Kurzfassung:</b> {k.summary}</p>}
      <div class="grid g2"><div>{anamnesis.map((g) => { const qs = g.questions.filter((q) => k.anamnesis[q.key]); return qs.length ? <div style="margin-bottom:12px"><h3>{g.title}</h3>{qs.map((q) => <div style="font-size:13px;margin-bottom:6px"><span class="muted">{q.label}</span><br />{k.anamnesis[q.key]}</div>)}</div> : null; })}</div>
        <div>{findings.map((f) => <div style="margin-bottom:12px"><h3>{f.title} · {fmtDate(f.date)}</h3><div class="vals">{f.values.filter((v) => v.value).map((v) => <div class={`val ${v.flag ?? ''}`}>{v.label}<b>{v.value}{v.unit ? ` ${v.unit}` : ''}</b></div>)}</div>{f.note && <p class="muted" style="font-size:13px">{f.note}</p>}</div>)}{findings.length === 0 && <p class="muted">Keine Befunde.</p>}</div></div>
    </Modal>}
  </div>;
}

function EnergyModal({ p, onClose }: { p: Plan; onClose: () => void }) {
  const d = db.value; const k = d.cases.find((x) => x.id === p.caseId)!; const a = d.animals.find((x) => x.id === k.animalId)!;
  const prev = (p.energy?.input ?? {}) as Partial<EnergyInput>;
  const [i, setI] = useState<EnergyInput>({ species: a.species, stage: 'normal', weightKg: a.weightKg ?? 0, bcs: a.bcs ?? 5, neutered: !!a.neutered, activity: a.activity ?? 'normal', breedFactor: 1, adultWeightKg: a.adultWeightKg, densityKcalPer100g: undefined, ...prev });
  const set = (x: Partial<EnergyInput>) => setI({ ...i, ...x });
  const [an, setAn] = useState({ moist: '', cp: '', cf: '', cfib: '', ash: '' });
  const r = computeEnergy(i);
  async function apply() { if (!r.ok) return say(r.error); await put('plans', { ...p, energy: { kcal: r.kcal, gramsPerDay: r.gramsPerDay, weight: r.calcWeight, steps: r.steps, notes: r.notes, input: i as any }, updatedAt: now() }); if (a.weightKg !== i.weightKg) await put('animals', { ...a, weightKg: i.weightKg, bcs: i.bcs, neutered: i.neutered, activity: i.activity }); onClose(); }
  const n = (v: string) => (v === '' ? undefined : Number(v));
  return <Modal title="Energiebedarf berechnen" onClose={onClose} wide>
    <div class="grid g4">
      <Field label="Lebensphase"><Select value={i.stage} onChange={(v) => set({ stage: v as any })} options={[['normal', 'Erwachsen'], ['senior', 'Senior'], ['growth', i.species === 'dog' ? 'Welpe' : 'Kitten'], ['gestation', 'Trächtig'], ['lactation', 'Säugend']]} /></Field>
      <Field label="Gewicht (kg)"><Input type="number" step="0.1" value={i.weightKg || ''} onInput={(v) => set({ weightKg: Number(v) })} /></Field>
      <Field label="BCS (1–9)"><Input type="number" step="1" value={i.bcs} onInput={(v) => set({ bcs: Number(v) })} /></Field>
      <Field label="Kastriert"><Select value={i.neutered ? 'ja' : 'nein'} onChange={(v) => set({ neutered: v === 'ja' })} options={[['nein', 'nein'], ['ja', 'ja']]} /></Field>
      <Field label="Aktivität"><Select value={i.activity} onChange={(v) => set({ activity: v as any })} options={[['low', 'wenig'], ['normal', 'normal'], ['high', 'sehr aktiv'], ['work', 'Arbeit']]} /></Field>
      {i.species === 'dog' && <Field label="Rassetyp"><Select value={String(i.breedFactor ?? 1)} onChange={(v) => set({ breedFactor: Number(v) as any })} options={[['1', 'normal'], ['0.85', 'sparsam (Labrador, Beagle …)'], ['1.15', 'hoch (Windhund, Terrier …)']]} /></Field>}
      {i.stage === 'growth' && <Field label="Endgewicht (kg)"><Input type="number" step="0.5" value={i.adultWeightKg ?? ''} onInput={(v) => set({ adultWeightKg: n(v) })} /></Field>}
      {(i.stage === 'gestation' || i.stage === 'lactation') && <Field label="Woche"><Input type="number" value={i.week ?? ''} onInput={(v) => set({ week: n(v) })} /></Field>}
      {i.stage === 'lactation' && <Field label={i.species === 'dog' ? 'Welpen' : 'Kitten'}><Input type="number" value={i.litter ?? ''} onInput={(v) => set({ litter: n(v) })} /></Field>}
      <Field label="Futter kcal/100 g" hint="Trocken ≈ 350–400, Nass ≈ 90–120, BARF ≈ 130–180"><Input type="number" value={i.densityKcalPer100g ?? ''} onInput={(v) => set({ densityKcalPer100g: n(v) })} /></Field>
    </div>
    <details><summary class="muted" style="cursor:pointer;font-size:13px">Energiegehalt aus analytischen Bestandteilen (Atwater)</summary><div class="row" style="margin-top:8px">{(['moist', 'cp', 'cf', 'cfib', 'ash'] as const).map((f) => <input type="number" placeholder={{ moist: 'Feuchte %', cp: 'Protein %', cf: 'Fett %', cfib: 'Faser %', ash: 'Asche %' }[f]} value={an[f]} onInput={(e) => setAn({ ...an, [f]: (e.target as HTMLInputElement).value })} style="width:120px" />)}<button class="btn s" onClick={() => { const me_ = energyFromAnalysis(+an.moist, +an.cp, +an.cf, +an.cfib, +an.ash); if (me_ == null) return say('Werte ergeben über 100 %.'); set({ densityKcalPer100g: me_ }); }}>übernehmen</button></div></details>
    <div class="card" style="margin:14px 0;background:var(--surface2)">{r.ok ? <><div class="grid g3"><div class="tile"><div class="v">{r.kcal.toLocaleString('de-DE')}</div><div class="l">kcal/Tag {r.range && `(${r.range[0]}–${r.range[1]})`}</div></div><div class="tile"><div class="v">{r.gramsPerDay?.toLocaleString('de-DE') ?? '–'}</div><div class="l">g/Tag</div></div><div class="tile"><div class="v">{r.calcWeight.toLocaleString('de-DE', { maximumFractionDigits: 1 })}</div><div class="l">{r.weightNote}</div></div></div><ol style="font-size:13px;color:var(--muted);margin-bottom:0">{r.steps.map((s) => <li>{s}</li>)}</ol></> : <p class="muted">{r.error}</p>}</div>
    <div class="row" style="justify-content:flex-end"><button class="btn" onClick={onClose}>Abbrechen</button><button class="btn p" onClick={apply} disabled={!r.ok}>In den Plan übernehmen</button></div>
  </Modal>;
}

/* ---------------- Druckansicht ---------------- */
function PlanPrint({ p }: { p: Plan }) {
  const d = db.value; const k = d.cases.find((x) => x.id === p.caseId)!; const a = d.animals.find((x) => x.id === k.animalId)!; const c = d.clients.find((x) => x.id === k.clientId)!;
  const author = p.createdBy === 'joe' ? 'Joe Rahn · Tierpsychologe, Diätetiker & Ernährungsberater' : 'Sabine Thöne-Groß · Ernährungsberaterin';
  return <div>
    <div class="row noprint" style="margin-bottom:14px"><a class="btn" href={`#/plan/${p.id}`}>← Zurück zum Editor</a><button class="btn p" onClick={() => window.print()}>Als PDF drucken</button><span class="muted" style="font-size:13px">Im Druckdialog „Als PDF speichern“ wählen – Ränder „Standard“, Kopf-/Fußzeilen aus.</span></div>
    <div class="print">
      <div class="head"><div><div style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#dc2369;font-weight:600">Napfgespräche · {serviceName(k.serviceId)}</div><h1>{p.title}</h1><div style="color:#555">für {a.name} ({a.species === 'dog' ? 'Hund' : 'Katze'}{a.breed ? `, ${a.breed}` : ''}{a.weightKg ? `, ${a.weightKg} kg` : ''}) · Halter: {c.name}</div></div><img src="/images/logo.png" alt="" /></div>
      {p.energy && <div style="background:#fdf2f6;border-radius:10px;padding:12px 16px;margin-bottom:16px"><b>Täglicher Energiebedarf: {p.energy.kcal.toLocaleString('de-DE')} kcal</b>{p.energy.gramsPerDay ? ` · entspricht etwa ${p.energy.gramsPerDay.toLocaleString('de-DE')} g des angegebenen Futters` : ''}<div style="font-size:12px;color:#666;margin-top:4px">Berechnet nach NRC 2006 / FEDIAF 2021 für {p.energy.weight.toLocaleString('de-DE', { maximumFractionDigits: 1 })} kg Rechengewicht. Richtwert – Gewicht und Figur bleiben der beste Kontrollwert.</div></div>}
      {p.sections.filter((s) => s.body.trim()).map((s) => <div><h2>{s.title}</h2><p>{s.body}</p></div>)}
      <div class="foot">Erstellt am {fmtDate(p.updatedAt)} von {author} · Version {p.version} · podcast@napfgespraeche.de · napfgespraeche.de<br />Dieser Plan ersetzt keine tierärztliche Untersuchung. Medikamente und Dosierungen nur in Absprache mit der behandelnden Tierärztin oder dem Tierarzt.</div>
    </div>
  </div>;
}
