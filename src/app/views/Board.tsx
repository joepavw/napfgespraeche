import { h } from 'preact';
import { db, me } from '../store';
import { STEPS, OWNERS, type CaseStep } from '../types';
import { services } from '../../content/leistungen';
import { fmtDate, OwnerBadge } from '../ui';
import { NewCase } from './NewCase';
import { useState } from 'preact/hooks';

export const serviceName = (id: string) => services.find((s) => s.id === id)?.title ?? id;

export function Board() {
  const d = db.value; const [neu, setNeu] = useState(false); const [mine, setMine] = useState(false);
  const open = d.cases.filter((c) => c.status === 'offen' || c.status === 'wartet').filter((c) => !mine || c.owner === me.value);
  const today = new Date().toISOString().slice(0, 10);
  const due = d.tasks.filter((t) => !t.done && t.due && t.due <= today);
  const next = d.cases.filter((c) => c.appointmentAt && c.appointmentAt >= new Date().toISOString()).sort((a, b) => a.appointmentAt!.localeCompare(b.appointmentAt!)).slice(0, 4);
  const animal = (id: string) => d.animals.find((a) => a.id === id);
  const client = (id: string) => d.clients.find((c) => c.id === id);
  return <div>
    <div class="top"><div><div class="kicker">In drei Schritten zum Plan</div><h1>Guten Tag, {OWNERS[me.value]}</h1></div>
      <div class="row"><label class="row" style="gap:6px;font-size:13px"><input type="checkbox" style="width:16px;height:16px" checked={mine} onChange={(e) => setMine((e.target as HTMLInputElement).checked)} /> nur meine</label><button class="btn p" onClick={() => setNeu(true)}>+ Neuer Fall</button></div></div>

    <div class="grid g3" style="margin-bottom:22px">
      <div class="card"><div class="kicker">Offene Fälle</div><div class="tile" style="margin-top:8px"><div class="v">{open.length}</div><div class="l">{open.filter((c) => c.owner === 'joe').length} Joe · {open.filter((c) => c.owner === 'sabine').length} Sabine</div></div></div>
      <div class="card"><div class="kicker">Fällige Aufgaben</div>{due.length === 0 ? <p class="muted" style="margin:8px 0 0">Nichts fällig.</p> : <div class="list" style="margin-top:8px">{due.slice(0, 4).map((t) => <a class="li" href={t.caseId ? `#/fall/${t.caseId}` : '#/aufgaben'} style="text-decoration:none;font-size:13px"><span>{t.title}</span><OwnerBadge o={t.owner} /></a>)}</div>}</div>
      <div class="card"><div class="kicker">Nächste Termine</div>{next.length === 0 ? <p class="muted" style="margin:8px 0 0">Keine Termine eingetragen.</p> : <div class="list" style="margin-top:8px">{next.map((c) => <a class="li" href={`#/fall/${c.id}`} style="text-decoration:none;font-size:13px"><span><b>{fmtDate(c.appointmentAt, true)}</b><br />{animal(c.animalId)?.name} · {serviceName(c.serviceId)}</span><OwnerBadge o={c.owner} /></a>)}</div>}</div>
    </div>

    <div class="board">
      {([1, 2, 3] as CaseStep[]).map((s) => { const cs = open.filter((c) => c.step === s).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)); return <div class="col">
        <h2><span class="n">{s}</span>{STEPS[s].title}<small>{cs.length}</small></h2>
        {cs.length === 0 && <div class="muted" style="padding:10px;font-size:13px">{STEPS[s].hint}</div>}
        {cs.map((c) => { const a = animal(c.animalId); const plan = d.plans.filter((p) => p.caseId === c.id).sort((x, y) => y.version - x.version)[0]; return <a class="cc" href={`#/fall/${c.id}`}>
          <b>{a?.name} <span class="muted" style="font-weight:400">· {client(c.clientId)?.name}</span></b>
          <div class="m"><span>{serviceName(c.serviceId)}</span><OwnerBadge o={c.owner} />{c.status === 'wartet' && <span class="badge warn">wartet</span>}{plan && <span class={`badge ${plan.status === 'freigegeben' || plan.status === 'versendet' ? 'ok' : ''}`}>Plan v{plan.version} · {plan.status.replace('_', ' ')}</span>}{c.appointmentAt && <span>📅 {fmtDate(c.appointmentAt)}</span>}</div>
        </a>; })}
      </div>; })}
    </div>
    {neu && <NewCase onClose={() => setNeu(false)} />}
  </div>;
}
