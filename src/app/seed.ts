import type { DB } from './types';
import { planTemplates } from './forms';

/** Demodaten für den lokalen Modus – zwei Fälle, damit man die drei Schritte sieht */
export function seed(): DB {
  const t = (d: number, h = 10) => { const x = new Date(); x.setDate(x.getDate() + d); x.setHours(h, 0, 0, 0); return x.toISOString(); };
  const c1 = 'c-demo-1', c2 = 'c-demo-2', a1 = 'a-demo-1', a2 = 'a-demo-2', k1 = 'k-demo-1', k2 = 'k-demo-2', k3 = 'k-demo-3';
  const sec = planTemplates.darm.sections();
  sec[0].body = 'Leo hat seit etwa einem Jahr wechselnde Kotkonsistenz, Blähungen nach kohlenhydratreichen Mahlzeiten und nächtliche Unruhe. Im Kotprofil ist das Zonulin mit 940 deutlich erhöht, der Dysbiose-Index liegt bei 3,1. Das passt zu einer gereizten Darmschleimhaut mit offenen Tight Junctions – kein Futterproblem, ein Schleimhautproblem.';
  return {
    clients: [
      { id: c1, name: 'Martina Hoffmann', email: 'm.hoffmann@example.de', phone: '0171 2345678', city: 'Leer', createdAt: t(-20) },
      { id: c2, name: 'Thomas Berger', email: 't.berger@example.de', city: 'Oldenburg', createdAt: t(-3) },
    ],
    animals: [
      { id: a1, clientId: c1, name: 'Leo', species: 'dog', breed: 'Mischling', sex: 'm', neutered: true, birthdate: '2021-04-12', weightKg: 24, bcs: 5, activity: 'normal', currentFood: 'Trockenfutter Sensitive Lamm & Reis, 280 g/Tag', conditions: 'wechselnde Kotkonsistenz seit ca. 1 Jahr, Blähungen' },
      { id: a2, clientId: c2, name: 'Mia', species: 'cat', breed: 'Europäisch Kurzhaar', sex: 'f', neutered: true, birthdate: '2019-09-01', weightKg: 5.4, bcs: 7, activity: 'low', currentFood: 'Nassfutter 2 × 100 g + Trockenfutter ad libitum' },
    ],
    cases: [
      { id: k1, animalId: a1, clientId: c1, serviceId: 'darm', owner: 'joe', step: 3, status: 'offen', appointmentAt: t(-14, 11),
        anamnesis: { anliegen: 'Durchfall und Blähungen seit einem Jahr, drei Futterwechsel, Probiotika 6 Wochen ohne Erfolg.', futterart: 'Trockenfutter', kot: 'wechselt zwischen geformt, weich und breiig; morgens meist weicher', blaehungen: 'stark nach Mahlzeiten mit Reis, nachts Bauchgrummeln', ballaststoffe: 'ja', snacks: 'Kaustangen täglich, Käse als Belohnung' },
        summary: 'Verdacht auf Schleimhautproblem / Leaky Gut, SIBO nicht ausgeschlossen. Kotprofil + B12/Folat veranlasst.', createdAt: t(-16), updatedAt: t(-1) },
      { id: k2, animalId: a2, clientId: c2, serviceId: 'erstgespraech', owner: 'sabine', step: 1, status: 'offen', appointmentAt: t(1, 14), anamnesis: {}, createdAt: t(-2), updatedAt: t(-2) },
      { id: k3, animalId: a1, clientId: c1, serviceId: 'rationscheck', owner: 'sabine', step: 2, status: 'offen', anamnesis: {}, summary: 'Rationscheck des aktuellen Trockenfutters parallel zum Darmaufbau', createdAt: t(-5), updatedAt: t(-5) },
    ],
    findings: [
      { id: 'f-demo-1', caseId: k1, kind: 'kot', date: t(-8).slice(0, 10), lab: 'Labor (Demo)', title: 'Kotprofil groß', values: [
        { key: 'dysbiose', label: 'Dysbiose-Index', value: '3,1', ref: '< 0 normal', flag: 'high' },
        { key: 'zonulin', label: 'Zonulin', value: '940', unit: 'ng/ml', ref: 'Ziel < 150', flag: 'high' },
        { key: 'siga', label: 'sekretorisches IgA', value: '380', unit: 'µg/g', flag: 'low' },
        { key: 'hefen', label: 'Hefen / Pilze', value: 'Candida vereinzelt', flag: 'ok' } ], note: 'Keine Parasiten. Pankreas-Elastase unauffällig.' },
      { id: 'f-demo-2', caseId: k1, kind: 'blut', date: t(-7).slice(0, 10), title: 'Blutbild klein + B12/Folat', values: [
        { key: 'b12', label: 'Cobalamin (B12)', value: '210', unit: 'ng/l', ref: '> 300', flag: 'low' },
        { key: 'folat', label: 'Folsäure', value: '21', unit: 'µg/l', ref: '7–17', flag: 'high' },
        { key: 'crp', label: 'CRP', value: '4', unit: 'mg/l', flag: 'ok' } ] },
    ],
    plans: [
      { id: 'p-demo-1', caseId: k1, version: 1, status: 'entwurf', title: 'Darmaufbau-Plan für Leo', createdBy: 'joe', createdAt: t(-1), updatedAt: t(-1),
        energy: { kcal: 1067, gramsPerDay: 292, weight: 24, input: { species: 'dog', stage: 'normal', weightKg: 24, bcs: 5, neutered: true, activity: 'normal', densityKcalPer100g: 365 }, steps: ['Stoffwechselgewicht = 24^0,75 = 10,84', 'Ausgangsfaktor „normal“: 110 kcal je kg^0,75 (FEDIAF 2021)', 'Kastriert × 0,9 → 99', 'Energie = 99 × 10,84 = 1.073 kcal/Tag', 'Futtermenge = 1.073 ÷ 365 × 100 = 294 g/Tag'], notes: [] },
        sections: sec },
    ],
    tasks: [
      { id: 't-demo-1', caseId: k1, title: 'Plan für Leo fertigstellen und Sabine zur Prüfung geben', owner: 'joe', due: t(1).slice(0, 10), done: false, createdAt: t(-1) },
      { id: 't-demo-2', caseId: k2, title: 'Erstberatung Mia – Fragebogen vorab schicken', owner: 'sabine', due: t(0).slice(0, 10), done: false, createdAt: t(-2) },
      { id: 't-demo-3', caseId: k1, title: 'Kotprofil-Kontrolle in 8 Wochen anstoßen', owner: 'joe', due: t(50).slice(0, 10), done: false, createdAt: t(-1) },
    ],
    log: [
      { id: 'l-1', caseId: k1, at: t(-16), who: 'system', text: 'Fall angelegt (Darm & Mikrobiom, Joe)' },
      { id: 'l-2', caseId: k1, at: t(-14, 12), who: 'joe', text: 'Erstberatung geführt – Verdacht Schleimhaut/Leaky Gut, Diagnostik veranlasst' },
      { id: 'l-3', caseId: k1, at: t(-7), who: 'joe', text: 'Befunde eingetragen: Zonulin 940, B12 niedrig, Folat hoch → Schritt 2' },
      { id: 'l-4', caseId: k1, at: t(-1), who: 'joe', text: 'Planentwurf v1 angelegt (Vorlage Darmaufbau) → Schritt 3' },
    ],
  };
}
