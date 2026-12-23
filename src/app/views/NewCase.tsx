import { h } from 'preact';
import { useState } from 'preact/hooks';
import { db, me, put, log } from '../store';
import { uid, now, type Owner, type Species } from '../types';
import { services } from '../../content/leistungen';
import { Modal, Field, Input, Select, go, say } from '../ui';

/** Neuer Fall: bestehenden Kunden/Tier wählen oder beide neu anlegen */
export function NewCase({ onClose, clientId: presetClient }: { onClose: () => void; clientId?: string }) {
  const d = db.value;
  const [clientId, setClientId] = useState(presetClient ?? '');
  const [animalId, setAnimalId] = useState('');
  const [cName, setCName] = useState(''); const [cMail, setCMail] = useState(''); const [cPhone, setCPhone] = useState('');
  const [aName, setAName] = useState(''); const [species, setSpecies] = useState<Species>('dog'); const [weight, setWeight] = useState('');
  const [serviceId, setServiceId] = useState('erstgespraech'); const [owner, setOwner] = useState<Owner>(me.value); const [when, setWhen] = useState('');
  const animals = d.animals.filter((a) => a.clientId === clientId);

  async function create() {
    let cid = clientId, aid = animalId;
    if (!cid) { if (!cName.trim()) return say('Bitte Kundennamen eingeben.'); cid = uid(); await put('clients', { id: cid, name: cName.trim(), email: cMail || undefined, phone: cPhone || undefined, createdAt: now() }); }
    if (!aid) { if (!aName.trim()) return say('Bitte Tiernamen eingeben.'); aid = uid(); await put('animals', { id: aid, clientId: cid, name: aName.trim(), species, weightKg: Number(weight) || undefined }); }
    const id = uid();
    await put('cases', { id, animalId: aid, clientId: cid, serviceId, owner, step: 1, status: 'offen', appointmentAt: when ? new Date(when).toISOString() : undefined, anamnesis: {}, createdAt: now(), updatedAt: now() });
    await log(id, `Fall angelegt (${services.find((s) => s.id === serviceId)?.title}, ${owner === 'joe' ? 'Joe' : 'Sabine'})`, 'system');
    onClose(); go(`/fall/${id}`); say('Fall angelegt.');
  }

  return <Modal title="Neuer Fall" onClose={onClose}>
    <div class="grid g2">
      <div>
        <h3>Kunde</h3>
        <Field label="Bestehender Kunde"><Select value={clientId} onChange={(v) => { setClientId(v); setAnimalId(''); }} options={[['', '– neu anlegen –'], ...d.clients.map((c) => [c.id, c.name] as [string, string])]} /></Field>
        {!clientId && <>
          <Field label="Name"><Input value={cName} onInput={setCName} /></Field>
          <Field label="E-Mail"><Input value={cMail} onInput={setCMail} type="email" /></Field>
          <Field label="Telefon"><Input value={cPhone} onInput={setCPhone} /></Field>
        </>}
      </div>
      <div>
        <h3>Tier</h3>
        {clientId && <Field label="Bestehendes Tier"><Select value={animalId} onChange={setAnimalId} options={[['', '– neu anlegen –'], ...animals.map((a) => [a.id, `${a.name} (${a.species === 'dog' ? 'Hund' : 'Katze'})`] as [string, string])]} /></Field>}
        {!animalId && <>
          <Field label="Name"><Input value={aName} onInput={setAName} /></Field>
          <Field label="Tierart"><Select value={species} onChange={(v) => setSpecies(v as Species)} options={[['dog', 'Hund'], ['cat', 'Katze']]} /></Field>
          <Field label="Gewicht (kg)"><Input value={weight} onInput={setWeight} type="number" step="0.1" /></Field>
        </>}
      </div>
    </div>
    <h3>Fall</h3>
    <div class="grid g3">
      <Field label="Leistung"><Select value={serviceId} onChange={setServiceId} options={services.filter((s) => s.id !== 'fachhandel').map((s) => [s.id, `${s.title} · ${s.price}`])} /></Field>
      <Field label="Zuständig"><Select value={owner} onChange={(v) => setOwner(v as Owner)} options={[['joe', 'Joe'], ['sabine', 'Sabine']]} /></Field>
      <Field label="Termin (optional)"><Input value={when} onInput={setWhen} type="datetime-local" /></Field>
    </div>
    <div class="row" style="justify-content:flex-end"><button class="btn" onClick={onClose}>Abbrechen</button><button class="btn p" onClick={create}>Fall anlegen</button></div>
  </Modal>;
}
