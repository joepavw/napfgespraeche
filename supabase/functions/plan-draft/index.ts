// Supabase Edge Function: KI-Planentwurf aus Anamnese, Befunden und Energiebedarf.
// Deploy:  supabase functions deploy plan-draft --no-verify-jwt=false
// Secret:  supabase secrets set ANTHROPIC_API_KEY=…
import { createClient } from 'npm:@supabase/supabase-js@2';

const SYSTEM = `Du schreibst Entwürfe für Ernährungs- und Darmaufbaupläne der Praxis „Napfgespräche“ (Joe Rahn, Tierpsychologe & Diätetiker; Sabine Thöne-Groß, Ernährungsberaterin BARF) für Hunde und Katzen.
Regeln:
- Du schreibst in der Stimme des angegebenen Autors, du-Form an den Halter, klar, warm, ohne Floskeln, ohne Meta-Kommentare („wichtig ist…“, „der Satz, der alles trägt“). Konkret: Mengen, Zeiträume, Reihenfolge.
- Fachlich nach NRC 2006 / FEDIAF 2021 und der Praxislinie des Podcasts: erst Schleimhaut, dann Bakterien, dann Fasern; Ration vor Methode; Ca:P erst Menge, dann Verhältnis; Omega-3:6 Ziel 1:2–1:4; resistente Stärke (Kartoffel/Reis vom Vortag); kein Dauer-Snacken (MMC).
- Medikamente, Antibiotika, Gallensäurebinder, Kortison: niemals dosieren – nur „in Absprache mit der Tierärztin/dem Tierarzt“.
- Was du nicht aus den Daten ableiten kannst, lässt du als „…“ offen oder stellst es als Frage an den Berater in eckigen Klammern [PRÜFEN: …].
- Antworte NUR als JSON: {"title": string, "sections": [{"title": string, "body": string}]}. Nutze die vorgegebenen Abschnittstitel, du darfst Abschnitte ergänzen. body ist Fließtext, Absätze mit Leerzeile, keine Markdown-Überschriften.`;

Deno.serve(async (req) => {
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    // Nur eingeloggte Team-Mitglieder
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } });
    const { data: ok } = await sb.rpc('is_team'); if (!ok) return new Response(JSON.stringify({ error: 'nicht berechtigt' }), { status: 403, headers: cors });

    const payload = await req.json();
    const user = `Autor: ${payload.author}\nLeistung: ${payload.service}\n\nTIER: ${JSON.stringify(payload.animal)}\nHALTER: ${payload.client?.name}\n\nKURZFASSUNG ERSTBERATUNG: ${payload.summary ?? '–'}\n\nANAMNESE:\n${(payload.anamnesis ?? []).map((x: any) => `- ${x.q}: ${x.a}`).join('\n') || '–'}\n\nBEFUNDE:\n${(payload.findings ?? []).map((f: any) => `${f.title} (${f.date}): ${f.values.map((v: any) => `${v.label} ${v.value}${v.unit ? ' ' + v.unit : ''}${v.flag ? ' [' + v.flag + ']' : ''}`).join('; ')}${f.note ? ' – ' + f.note : ''}`).join('\n') || '–'}\n\nENERGIEBEDARF: ${payload.energy ? `${payload.energy.kcal} kcal/Tag, ${payload.energy.gramsPerDay ?? '?'} g/Tag, Rechengewicht ${payload.energy.weight} kg` : 'noch nicht berechnet'}\n\nPLAN-GERÜST: Titel „${payload.template?.title}“, Abschnitte: ${(payload.template?.sections ?? []).join(' | ')}`;

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': Deno.env.get('ANTHROPIC_API_KEY')!, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-sonnet-4-5', max_tokens: 4000, system: SYSTEM, messages: [{ role: 'user', content: user }] }),
    });
    const j = await r.json(); if (!r.ok) throw new Error(j.error?.message ?? 'API-Fehler');
    const text = j.content?.[0]?.text ?? '';
    const m = text.match(/\{[\s\S]*\}/); const out = JSON.parse(m ? m[0] : text);
    return new Response(JSON.stringify(out), { headers: { ...cors, 'content-type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message ?? e) }), { status: 500, headers: cors });
  }
});
