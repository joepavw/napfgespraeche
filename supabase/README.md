# Supabase-Anbindung der Praxis-App

1. Projekt anlegen (Region eu-central-1). `schema.sql` im SQL-Editor ausführen; Sabines E-Mail in `team` eintragen.
2. Auth → E-Mail-Provider an (Magic Link; Passwort optional). Site URL: https://napfgespraeche.de, Redirect: https://napfgespraeche.de/app/
3. GitHub-Secrets: `SUPABASE_URL`, `SUPABASE_ANON_KEY` → der Build bettet sie als `PUBLIC_SUPABASE_*` ein; damit schaltet die App vom Demo- in den Datenbank-Modus.
4. Edge Function: `supabase functions deploy plan-draft` und `supabase secrets set ANTHROPIC_API_KEY=…` (per Supabase-CLI, oder über das Dashboard → Edge Functions → Deploy from editor).
5. Realtime ist für `records` aktiviert (optional für Live-Sync zwischen Joe und Sabine).
