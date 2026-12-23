export type Owner = 'joe' | 'sabine';
export const OWNERS: Record<Owner, string> = { joe: 'Joe', sabine: 'Sabine' };

export type Species = 'dog' | 'cat';
export type Sex = 'm' | 'f';

/** Die drei Schritte zum Plan + Abschluss */
export type CaseStep = 1 | 2 | 3;
export type CaseStatus = 'offen' | 'wartet' | 'abgeschlossen' | 'abgebrochen';
export const STEPS: Record<CaseStep, { title: string; short: string; hint: string }> = {
  1: { title: 'Erstberatung & Anamnese', short: 'Anamnese', hint: 'Gespräch, Fragebogen, Fütterungsprotokoll' },
  2: { title: 'Analyse & Befunde', short: 'Analyse', hint: 'Kotprofil, Blutbild, Rationsbilanz' },
  3: { title: 'Plan & Begleitung', short: 'Plan', hint: 'Plan schreiben, freigeben, versenden, Rückfragen' },
};

export interface Client {
  id: string; name: string; email?: string; phone?: string; city?: string; notes?: string;
  createdAt: string;
}

export interface Animal {
  id: string; clientId: string; name: string; species: Species; breed?: string; sex?: Sex; neutered?: boolean;
  birthdate?: string; weightKg?: number; bcs?: number; activity?: 'low' | 'normal' | 'high' | 'work';
  adultWeightKg?: number; conditions?: string; medication?: string; currentFood?: string; notes?: string;
}

export type FindingKind = 'kot' | 'blut' | 'sonstiges';
export interface FindingValue { key: string; label: string; value: string; unit?: string; ref?: string; flag?: 'low' | 'high' | 'ok' }
export interface Finding {
  id: string; caseId: string; kind: FindingKind; date: string; lab?: string; title: string;
  values: FindingValue[]; note?: string; fileName?: string; fileUrl?: string;
}

export interface Case {
  id: string; animalId: string; clientId: string; serviceId: string; owner: Owner;
  step: CaseStep; status: CaseStatus; appointmentAt?: string; calendlyUrl?: string;
  anamnesis: Record<string, string>;      // Antworten des Fragebogens (key → Text)
  summary?: string;                        // Kurzfassung der Erstberatung
  createdAt: string; updatedAt: string;
}

export type PlanStatus = 'entwurf' | 'in_pruefung' | 'freigegeben' | 'versendet';
export interface PlanSection { id: string; title: string; body: string }
export interface Plan {
  id: string; caseId: string; version: number; status: PlanStatus; title: string;
  energy?: { kcal: number; gramsPerDay: number | null; weight: number; steps: string[]; notes: string[]; input: Record<string, unknown> };
  sections: PlanSection[]; createdBy: Owner; createdAt: string; updatedAt: string; aiDraft?: boolean;
}

export interface Task { id: string; caseId?: string; title: string; owner: Owner; due?: string; done: boolean; createdAt: string }

export interface LogEntry { id: string; caseId: string; at: string; who: Owner | 'system'; text: string }

export interface DB { clients: Client[]; animals: Animal[]; cases: Case[]; findings: Finding[]; plans: Plan[]; tasks: Task[]; log: LogEntry[] }

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
export const now = () => new Date().toISOString();
