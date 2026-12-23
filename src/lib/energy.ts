/**
 * Energiebedarf Hund/Katze – identische Logik wie der öffentliche Rechner (/rechner),
 * als reine Funktion, damit die Praxis-App sie im Plan-Editor nutzen kann.
 * Quellen: NRC 2006, FEDIAF 2021.
 */
export type Species = 'dog' | 'cat';
export type Stage = 'normal' | 'senior' | 'growth' | 'gestation' | 'lactation';
export type Activity = 'low' | 'normal' | 'high' | 'work';

export interface EnergyInput {
  species: Species;
  stage: Stage;
  weightKg: number;
  bcs?: number;                 // 1–9, Standard 5
  neutered?: boolean;
  activity?: Activity;
  breedFactor?: 1 | 0.85 | 1.15; // nur Hund
  adultWeightKg?: number;       // Wachstum
  ageWeeks?: number;            // Wachstum (optional)
  week?: number;                // Trächtigkeits-/Laktationswoche
  litter?: number;              // Welpen/Kitten
  densityKcalPer100g?: number;  // Futter
}

export interface EnergyResult {
  ok: true; title: string; kcal: number; range: [number, number] | null;
  calcWeight: number; weightNote: string; steps: string[]; notes: string[];
  gramsPerDay: number | null;
}
export interface EnergyError { ok: false; error: string }

const fmt = (n: number, d = 0) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: d }).format(n);

export function computeEnergy(i: EnergyInput): EnergyResult | EnergyError {
  const sp = i.species, st = i.stage, bw = i.weightKg, bcs = i.bcs ?? 5, neutered = !!i.neutered;
  const activity = i.activity ?? 'normal', breed = sp === 'dog' ? (i.breedFactor ?? 1) : 1;
  if (!(bw > 0)) return { ok: false, error: 'Bitte das aktuelle Körpergewicht eingeben.' };
  const steps: string[] = [], notes: string[] = [];

  let w = bw, weightNote = 'aktuelles Gewicht';
  if (bcs > 5 && st !== 'growth') {
    w = bw / (1 + 0.1 * (bcs - 5)); weightNote = `geschätztes Idealgewicht (BCS ${bcs})`;
    steps.push(`Idealgewicht ≈ ${fmt(bw, 1)} kg ÷ (1 + 0,1 × ${bcs - 5}) = ${fmt(w, 1)} kg – bei Übergewicht wird mit dem Idealgewicht gerechnet.`);
    notes.push('Zur Gewichtsreduktion liegt das Ziel meist bei 60–80 % des Erhaltungsbedarfs – nur mit vollwertigem Futter und begleitet.');
  } else if (bcs < 5 && st !== 'growth') {
    notes.push('Eher zu dünn: Bedarf gilt für das aktuelle Gewicht; zum Zunehmen 10–20 % mehr anbieten, wöchentlich wiegen.');
  }
  const exp = sp === 'dog' ? 0.75 : 0.67;
  const mw = Math.pow(w, exp);
  steps.push(`Stoffwechselgewicht = ${fmt(w, 1)}^${sp === 'dog' ? '0,75' : '0,67'} = ${fmt(mw, 2)}`);

  let kcal = 0, range: [number, number] | null = null, title = 'Täglicher Energiebedarf';

  if (sp === 'dog') {
    if (st === 'growth') {
      const aw = i.adultWeightKg ?? 0;
      if (!(aw > 0)) return { ok: false, error: 'Bitte das erwartete Endgewicht eingeben.' };
      if (!(aw >= bw)) return { ok: false, error: 'Das Endgewicht sollte mindestens dem aktuellen Gewicht entsprechen.' };
      const p = bw / aw, mwp = Math.pow(bw, 0.75), f = 254.1 - 135 * p;
      kcal = f * mwp; const nrc = 130 * mwp * 3.2 * (Math.exp(-0.87 * p) - 0.1); range = [kcal, nrc];
      title = 'Energiebedarf im Wachstum';
      steps.push(`Wachstumsanteil p = ${fmt(bw, 1)} ÷ ${fmt(aw, 1)} = ${fmt(p, 2)}`);
      steps.push(`Faktor = 254,1 − 135 × ${fmt(p, 2)} = ${fmt(f, 1)} kcal je kg^0,75 (FEDIAF 2021)`);
      steps.push(`Energie = ${fmt(f, 1)} × ${fmt(bw, 1)}^0,75 = ${fmt(kcal)} kcal/Tag (NRC 2006 zum Vergleich: ${fmt(nrc)} kcal)`);
      notes.push('Welpen großer Rassen am unteren Rand füttern, schlank halten, Ca:P exakt bilanzieren.');
    } else if (st === 'gestation') {
      const wk = i.week ?? 0; if (!(wk >= 1)) return { ok: false, error: 'Bitte die Trächtigkeitswoche eingeben.' };
      const base = 130 * mw;
      if (wk <= 4) { kcal = base; steps.push(`Bis zur 4. Woche Erhaltungsbedarf: 130 × ${fmt(mw, 2)} = ${fmt(kcal)} kcal/Tag`); }
      else { kcal = base + 26 * w; steps.push(`Ab der 5. Woche: 130 × ${fmt(mw, 2)} + 26 × ${fmt(w, 1)} = ${fmt(kcal)} kcal/Tag (NRC 2006)`); }
      title = 'Energiebedarf in der Trächtigkeit';
    } else if (st === 'lactation') {
      const wk = i.week ?? 0, n = i.litter ?? 0;
      if (!(wk >= 1) || !(n >= 1)) return { ok: false, error: 'Bitte Laktationswoche und Anzahl der Welpen eingeben.' };
      const L = [0.75, 0.95, 1.1, 1.2][Math.min(wk, 4) - 1]; const perKg = n <= 4 ? 24 * n : 96 + 12 * (n - 4);
      kcal = 145 * mw + perKg * w * L; title = 'Energiebedarf in der Laktation';
      steps.push(`Grundbedarf säugend = 145 × ${fmt(mw, 2)} = ${fmt(145 * mw)} kcal`);
      steps.push(`Milchleistung = ${perKg} × ${fmt(w, 1)} × ${fmt(L, 2)} = ${fmt(perKg * w * L)} kcal (NRC 2006, ${n} Welpen)`);
      steps.push(`Summe = ${fmt(kcal)} kcal/Tag`);
    } else {
      const base: Record<Activity, number> = { low: 95, normal: 110, high: 125, work: 160 };
      let factor = base[activity];
      steps.push(`Ausgangsfaktor „${activity}“: ${factor} kcal je kg^0,75 (FEDIAF 2021)`);
      if (st === 'senior') { factor *= 0.9; steps.push(`Senior × 0,9 → ${fmt(factor, 1)}`); }
      if (neutered) { factor *= 0.9; steps.push(`Kastriert × 0,9 → ${fmt(factor, 1)}`); }
      if (breed !== 1) { factor *= breed; steps.push(`Rassetyp × ${fmt(breed, 2)} → ${fmt(factor, 1)}`); }
      kcal = factor * mw; range = [kcal * 0.85, kcal * 1.15];
      steps.push(`Energie = ${fmt(factor, 1)} × ${fmt(mw, 2)} = ${fmt(kcal)} kcal/Tag`);
      if (st === 'senior') notes.push('Senioren: weniger Energie, aber nicht weniger Nährstoffe – hochwertiges Protein gegen Muskelabbau.');
    }
  } else {
    if (st === 'growth') {
      const aw = i.adultWeightKg ?? 0;
      if (!(aw > 0)) return { ok: false, error: 'Bitte das erwartete Endgewicht eingeben.' };
      if (!(aw >= bw)) return { ok: false, error: 'Das Endgewicht sollte mindestens dem aktuellen Gewicht entsprechen.' };
      const p = bw / aw, f = 6.7 * (Math.exp(-0.189 * p) - 0.66);
      kcal = 100 * Math.pow(bw, 0.67) * f; title = 'Energiebedarf im Wachstum';
      steps.push(`p = ${fmt(bw, 2)} ÷ ${fmt(aw, 1)} = ${fmt(p, 2)}; Faktor = 6,7 × (e^(−0,189 × p) − 0,66) = ${fmt(f, 2)} (NRC 2006)`);
      steps.push(`Energie = 100 × ${fmt(bw, 2)}^0,67 × ${fmt(f, 2)} = ${fmt(kcal)} kcal/Tag`);
    } else if (st === 'gestation') {
      const wk = i.week ?? 0; if (!(wk >= 1)) return { ok: false, error: 'Bitte die Trächtigkeitswoche eingeben.' };
      kcal = 140 * mw; title = 'Energiebedarf in der Trächtigkeit';
      steps.push(`Trächtige Katze: 140 × ${fmt(mw, 2)} = ${fmt(kcal)} kcal/Tag (NRC 2006)`);
    } else if (st === 'lactation') {
      const wk = i.week ?? 0, n = i.litter ?? 0;
      if (!(wk >= 1) || !(n >= 1)) return { ok: false, error: 'Bitte Laktationswoche und Anzahl der Kitten eingeben.' };
      const L = wk <= 2 ? 0.9 : wk <= 4 ? 1.2 : wk <= 6 ? 1.1 : 1.0; const milk = 18 * n * w * L;
      kcal = 100 * mw + milk; title = 'Energiebedarf in der Laktation';
      steps.push(`Erhaltung = 100 × ${fmt(mw, 2)} = ${fmt(100 * mw)} kcal; Milch = 18 × ${n} × ${fmt(w, 1)} × ${fmt(L, 1)} = ${fmt(milk)} kcal; Summe = ${fmt(kcal)} kcal/Tag`);
    } else {
      if (bcs >= 7) { const mw04 = Math.pow(w, 0.4); kcal = 130 * mw04; steps.push(`Übergewichtige Katze (NRC 2006): 130 × ${fmt(w, 1)}^0,4 = ${fmt(kcal)} kcal/Tag`); }
      else {
        let factor = neutered || activity === 'low' ? 75 : 100;
        if (activity === 'high' && !neutered) factor = 110;
        steps.push(`Faktor: ${factor} kcal je kg^0,67 (NRC 2006 / FEDIAF)`); kcal = factor * mw;
      }
      range = [kcal * 0.85, kcal * 1.15]; steps.push(`Energie = ${fmt(kcal)} kcal/Tag`);
      if (neutered) notes.push('Nach Kastration sinkt der Bedarf, der Appetit nicht – Menge abwiegen.');
    }
  }
  const d = i.densityKcalPer100g ?? 0;
  const gramsPerDay = d > 0 ? Math.round(kcal / d * 100) : null;
  if (gramsPerDay) steps.push(`Futtermenge = ${fmt(kcal)} ÷ ${fmt(d)} × 100 = ${fmt(gramsPerDay)} g/Tag`);
  return { ok: true, title, kcal: Math.round(kcal), range: range ? [Math.round(range[0]), Math.round(range[1])] : null, calcWeight: w, weightNote, steps, notes, gramsPerDay };
}

/** Modifizierte Atwater-Faktoren: kcal je 100 g aus analytischen Bestandteilen (%) */
export function energyFromAnalysis(moist: number, cp: number, cf: number, cfib: number, ash: number): number | null {
  const nfe = 100 - moist - cp - cf - cfib - ash; if (nfe < 0) return null;
  return Math.round(3.5 * cp + 8.5 * cf + 3.5 * nfe);
}
