import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './app.css';
import { init, ready, me, setMe, mode, makeSupabaseAdapter, resetDemo, db } from './store';
import { OWNERS } from './types';
import { route, toast, say } from './ui';
import { Board } from './views/Board';
import { Clients, ClientView } from './views/Clients';
import { CaseView, Tasks } from './views/Case';
import { PlanEditor } from './views/PlanEditor';

const SB_URL = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const SB_ANON = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

export function App() {
  const [sb, setSb] = useState<any>(null); const [session, setSession] = useState<any>(undefined); const [err, setErr] = useState('');
  useEffect(() => { (async () => {
    if (SB_URL && SB_ANON) {
      const { adapter, client } = await makeSupabaseAdapter(SB_URL, SB_ANON); setSb(client);
      const { data } = await client.auth.getSession(); setSession(data.session);
      client.auth.onAuthStateChange((_: any, s: any) => setSession(s));
      if (data.session) { try { await init(adapter); } catch (e: any) { setErr(e.message); } }
      client.auth.onAuthStateChange(async (_: any, s: any) => { if (s && !ready.value) { try { await init(adapter); } catch (e: any) { setErr(e.message); } } });
    } else { setSession(null); await init(); }
  })(); }, []);

  if (SB_URL && session === undefined) return <div class="login"><p class="muted">Lade …</p></div>;
  if (SB_URL && !session) return <Login sb={sb} />;
  if (!ready.value) return <div class="login"><p class="muted">{err || 'Lade Daten …'}</p></div>;

  const r = route.value; const [path, qs] = r.split('?'); const seg = path.split('/').filter(Boolean); const q = new URLSearchParams(qs || '');
  let view = <Board />;
  if (seg[0] === 'kunden') view = <Clients />;
  else if (seg[0] === 'kunde') view = <ClientView id={seg[1]} />;
  else if (seg[0] === 'fall') view = <CaseView id={seg[1]} tab={q.get('tab') ?? undefined} />;
  else if (seg[0] === 'plan') view = <PlanEditor id={seg[1]} print={seg[2] === 'druck'} />;
  else if (seg[0] === 'aufgaben') view = <div><div class="top"><h1>Aufgaben</h1></div><Tasks /></div>;
  const on = (p: string) => (p === '/' ? path === '/' : path.startsWith(p)) ? 'on' : '';
  const openTasks = db.value.tasks.filter((t) => !t.done && t.owner === me.value).length;

  return <div class="app">
    <aside class="side">
      <div class="brand"><img src="/images/logo.png" alt="" /><div>Napfgespräche<small>Praxis</small></div></div>
      <a href="#/" class={on('/')}>▦ Übersicht</a>
      <a href="#/kunden" class={on('/kunde')}>👥 Kunden & Tiere</a>
      <a href="#/aufgaben" class={on('/aufgaben')}>☑ Aufgaben {openTasks ? <span class="badge acc" style="margin-left:auto">{openTasks}</span> : null}</a>
      <a href="/rechner" target="_blank">⚖ Rechner (Website)</a>
      <a href="/darm-kompass" target="_blank">🧭 Darm-Kompass</a>
      <div class="sp" />
      <div class="me">Angemeldet als<select value={me.value} onChange={(e) => setMe((e.target as HTMLSelectElement).value as any)}>{Object.entries(OWNERS).map(([k, v]) => <option value={k}>{v}</option>)}</select>
        {mode.value === 'local' ? <div style="margin-top:10px"><span class="badge warn">Demo-Modus</span><div style="font-size:11px;margin-top:6px">Daten liegen nur in diesem Browser. <a href="#" onClick={(e) => { e.preventDefault(); if (confirm('Demodaten zurücksetzen?')) resetDemo().then(() => say('Zurückgesetzt.')); }}>Zurücksetzen</a></div></div>
          : <div style="margin-top:10px"><span class="badge ok">Datenbank verbunden</span><div style="font-size:11px;margin-top:6px"><a href="#" onClick={(e) => { e.preventDefault(); sb?.auth.signOut(); }}>Abmelden</a></div></div>}
      </div>
    </aside>
    <main class="main">{view}</main>
    {toast.value && <div class="toast">{toast.value}</div>}
  </div>;
}

function Login({ sb }: { sb: any }) {
  const [email, setEmail] = useState(''); const [sent, setSent] = useState(false); const [pw, setPw] = useState(''); const [err, setErr] = useState('');
  async function magic() { const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + '/app/' } }); if (error) setErr(error.message); else setSent(true); }
  async function pass() { const { error } = await sb.auth.signInWithPassword({ email, password: pw }); if (error) setErr(error.message); }
  return <div class="login"><div class="card" style="width:min(420px,100%)"><div class="brand"><img src="/images/logo.png" alt="" /><div>Napfgespräche<small>Praxis-App</small></div></div>
    {sent ? <p>Link ist unterwegs – bitte E-Mail öffnen.</p> : <>
      <div class="field"><label>E-Mail</label><input type="email" value={email} onInput={(e) => setEmail((e.target as HTMLInputElement).value)} /></div>
      <div class="field"><label>Passwort (optional)</label><input type="password" value={pw} onInput={(e) => setPw((e.target as HTMLInputElement).value)} onKeyDown={(e) => e.key === 'Enter' && pass()} /></div>
      {err && <p class="badge bad">{err}</p>}
      <div class="row"><button class="btn p" onClick={pw ? pass : magic}>{pw ? 'Anmelden' : 'Login-Link schicken'}</button></div></>}
  </div></div>;
}
