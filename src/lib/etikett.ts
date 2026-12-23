/**
 * Etiketten-Check: Deklaration eines Fertigfutters → Energie, Energieanteile, Trockensubstanz-Gehalte,
 * Nährstoffe je 1.000 kcal gegen FEDIAF 2021 (Minimum, teils Maximum). NRC 2006 als Zweitwert bei Protein/Fett.
 */
import { REQ, type Species, type Stage as CaStage } from './calcium';

export type Stage = 'adult' | 'growth_early' | 'growth_late' | 'repro';
export interface Decl { moist: number; cp: number; cf: number; cfib: number; ash: number; ca?: number; p?: number; na?: number; mg?: number; omega3?: number; omega6?: number; taurin?: number; vitD?: number; vitE?: number; zn?: number; cu?: number; iod?: number; }

/** FEDIAF 2021 Minimum je 1.000 kcal ME (g bzw. mg/µg) – Auswahl der Werte, die auf Etiketten vorkommen */
export const MIN: Record<Species, Record<Stage, { protein: number; fat: number; na: number; mg: number; zn: number; cu: number; iod: number; vitD: number; vitE: number; taurin?: number; omega6: number; nrcProtein: number; nrcFat: number }>> = {
  dog: {
    adult: { protein: 45, fat: 13.75, na: 0.25, mg: 0.18, zn: 18, cu: 1.8, iod: 0.26, vitD: 3.45, vitE: 9, omega6: 3.3, nrcProtein: 25, nrcFat: 13.8 },
    growth_early: { protein: 62.5, fat: 21.3, na: 0.55, mg: 0.1, zn: 25, cu: 2.75, iod: 0.38, vitD: 3.45, vitE: 9, omega6: 3.3, nrcProtein: 56.3, nrcFat: 21.3 },
    growth_late: { protein: 50, fat: 21.3, na: 0.55, mg: 0.1, zn: 25, cu: 2.75, iod: 0.38, vitD: 3.45, vitE: 9, omega6: 3.3, nrcProtein: 43.8, nrcFat: 21.3 },
    repro: { protein: 62.5, fat: 21.3, na: 0.55, mg: 0.1, zn: 25, cu: 2.75, iod: 0.38, vitD: 3.45, vitE: 9, omega6: 3.3, nrcProtein: 50, nrcFat: 21.3 },
  },
  cat: {
    adult: { protein: 62.5, fat: 22.5, na: 0.19, mg: 0.1, zn: 18.75, cu: 1.25, iod: 0.325, vitD: 0.63, vitE: 9.5, taurin: 0.25, omega6: 1.25, nrcProtein: 50, nrcFat: 22.5 },
    growth_early: { protein: 70, fat: 22.5, na: 0.4, mg: 0.1, zn: 18.75, cu: 2.5, iod: 0.45, vitD: 0.7, vitE: 9.5, taurin: 0.25, omega6: 1.25, nrcProtein: 56.3, nrcFat: 22.5 },
    growth_late: { protein: 70, fat: 22.5, na: 0.4, mg: 0.1, zn: 18.75, cu: 2.5, iod: 0.45, vitD: 0.7, vitE: 9.5, taurin: 0.25, omega6: 1.25, nrcProtein: 56.3, nrcFat: 22.5 },
    repro: { protein: 70, fat: 22.5, na: 0.4, mg: 0.1, zn: 18.75, cu: 2.5, iod: 0.45, vitD: 0.7, vitE: 9.5, taurin: 0.25, omega6: 1.25, nrcProtein: 53.8, nrcFat: 22.5 },
  },
};
/** Natrium-Maximum FEDIAF je 1.000 kcal */
export const MAX: Record<Species, Partial<Record<'na', number>>> = { dog: { na: 3.75 }, cat: { na: 3.75 } };
/** EU-Höchstgehalte für Zusatzstoffe je kg Alleinfutter (12 % Feuchte): Vit. D3 2.000 IE = 50 µg, Kupfer 28 mg, Zink 150 mg, Jod 11 mg */
export const LEGAL_PER_KG: Record<'vitD' | 'cu' | 'zn' | 'iod', { max: number; unit: string }> = { vitD: { max: 50, unit: 'µg/kg' }, cu: { max: 28, unit: 'mg/kg' }, zn: { max: 150, unit: 'mg/kg' }, iod: { max: 11, unit: 'mg/kg' } };

export interface Line { key: string; label: string; value: number | null; unit: string; per1000: number | null; min?: number; max?: number | null; maxLabel?: string; nrc?: number; status: 'low' | 'ok' | 'high' | 'na'; note?: string }
export interface EtikettResult {
  kcal100: number; dm: number; nfe: number; dmPct: { protein: number; fat: number; nfe: number; fiber: number; ash: number };
  energyShare: { protein: number; fat: number; nfe: number }; gramsPerDay: number | null;
  lines: Line[]; flags: string[]; req: ReturnType<typeof caReq>;
}
const caReq = (s: Species, st: Stage) => REQ[s][st as CaStage];

export function evaluateLabel(species: Species, stage: Stage, d: Decl, kcalPerDay?: number): EtikettResult | { error: string } {
  const nfe = 100 - d.moist - d.cp - d.cf - d.cfib - d.ash;
  if (nfe < -0.5) return { error: 'Die Angaben ergeben mehr als 100 % – bitte Werte prüfen.' };
  const nfeC = Math.max(0, nfe);
  const kcal100 = 3.5 * d.cp + 8.5 * d.cf + 3.5 * nfeC; // modifizierte Atwater-Faktoren (NRC/FEDIAF)
  const dm = 100 - d.moist;
  const dmPct = { protein: d.cp / dm * 100, fat: d.cf / dm * 100, nfe: nfeC / dm * 100, fiber: d.cfib / dm * 100, ash: d.ash / dm * 100 };
  const eP = 3.5 * d.cp, eF = 8.5 * d.cf, eN = 3.5 * nfeC, eT = eP + eF + eN || 1;
  const energyShare = { protein: eP / eT * 100, fat: eF / eT * 100, nfe: eN / eT * 100 };
  const per = (v?: number) => v == null || isNaN(v) ? null : v / kcal100 * 1000; // je 100 g → je 1.000 kcal
  const m = MIN[species][stage], mx = MAX[species], cr = caReq(species, stage);
  const st = (v: number | null, min?: number, max?: number | null): Line['status'] => v == null ? 'na' : min != null && v < min ? 'low' : max != null && v > max ? 'high' : 'ok';
  const L = (key: string, label: string, raw: number | undefined, unit: string, min?: number, max?: number | null, nrc?: number, scale = 1, note?: string): Line => { const p = per(raw); const p2 = p == null ? null : p * scale; return { key, label, value: raw ?? null, unit, per1000: p2, min, max, nrc, status: st(p2, min, max), note }; };
  const lines: Line[] = [
    L('protein', 'Rohprotein', d.cp, 'g', m.protein, null, m.nrcProtein),
    L('fat', 'Rohfett', d.cf, 'g', m.fat, null, m.nrcFat),
    L('nfe', 'NfE (Kohlenhydrate, rechnerisch)', nfeC, 'g', undefined, undefined, undefined, 1, 'kein Bedarf – Hund und Katze brauchen keine Kohlenhydrate; Richtwert für „stärkelastig“: über 30 % der Energie'),
    L('fiber', 'Rohfaser', d.cfib, 'g'),
    L('ash', 'Rohasche', d.ash, 'g', undefined, undefined, undefined, 1, 'Mineralstoffsumme; über 10 % in der Trockenmasse deutet auf viel Knochen/Mineral hin'),
    L('ca', 'Calcium', d.ca, 'g', cr.caMin, cr.caMax, cr.nrcCa),
    L('p', 'Phosphor', d.p, 'g', cr.pMin, cr.pMax, cr.nrcP),
    L('na', 'Natrium', d.na, 'g', m.na, mx.na),
    L('mg', 'Magnesium', d.mg, 'g', m.mg, null),
    L('omega6', 'Omega-6 (Linolsäure)', d.omega6, 'g', m.omega6, null),
    L('omega3', 'Omega-3', d.omega3, 'g', undefined, undefined, undefined, 1, 'FEDIAF nennt für erwachsene Tiere kein Minimum; Praxisziel Omega-3:6 = 1:2 bis 1:4'),
    L('taurin', 'Taurin', d.taurin, 'g', m.taurin, null, undefined, 1, species === 'dog' ? 'für Hunde nicht essenziell' : undefined),
    // Zusatzstoffe stehen meist je kg: Nutzer gibt je kg ein → wir rechnen auf 100 g um (÷10) in der Seite
    L('vitD', 'Vitamin D3', d.vitD, 'µg', m.vitD, null),
    L('vitE', 'Vitamin E', d.vitE, 'mg', m.vitE, null),
    L('zn', 'Zink', d.zn, 'mg', m.zn, null),
    L('cu', 'Kupfer', d.cu, 'mg', m.cu, null),
    L('iod', 'Jod', d.iod, 'mg', m.iod, null),
  ];
  for (const l of lines) { const lg = (LEGAL_PER_KG as any)[l.key]; if (lg) { l.maxLabel = `${lg.max} ${lg.unit}`; if (l.value != null && l.value * 10 > lg.max * 1.001) l.status = 'high'; } }
  const flags: string[] = [];
  if (energyShare.nfe > 30) flags.push(`${Math.round(energyShare.nfe)} % der Energie kommen aus Kohlenhydraten – das ist ein stärkelastiges Futter. Für Diabetiker, Katzen und Hunde mit Dünndarmproblemen (SIBO) eher ungeeignet.`);
  if (energyShare.nfe < 10 && d.moist < 20) flags.push('Sehr kohlenhydratarmes Trockenfutter – prüfe, ob die Bindung über Hülsenfrüchte oder Kartoffel läuft (Zutatenliste).');
  if (dmPct.ash > 10) flags.push(`Rohasche ${dmPct.ash.toFixed(1)} % in der Trockenmasse – hoher Mineralstoff- oder Knochenanteil; Calcium und Phosphor genau anschauen.`);
  if (d.ca && d.p && d.ca / d.p < 1) flags.push('Mehr Phosphor als Calcium – bei Alleinfutter ungewöhnlich, bei Ergänzungsfutter normal.');
  if (species === 'cat' && d.taurin == null) flags.push('Taurin ist nicht deklariert. Bei Katzen-Alleinfutter muss es zugesetzt sein (mind. 0,25 g je 1.000 kcal nach FEDIAF) – beim Hersteller nachfragen.');
  if (dmPct.protein < 25 && species === 'cat') flags.push('Unter 25 % Protein in der Trockenmasse ist für eine Katze knapp – sie ist strikter Fleischfresser.');
  const gramsPerDay = kcalPerDay && kcalPerDay > 0 ? Math.round(kcalPerDay / kcal100 * 100) : null;
  return { kcal100: Math.round(kcal100), dm, nfe: nfeC, dmPct, energyShare, gramsPerDay, lines, flags, req: cr };
}
