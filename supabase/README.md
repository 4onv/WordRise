# WordRise accounts

The game stays at https://4onv.github.io/WordRise/. No user is required to sign in to play. With empty config the browser stores progress locally and makes no account requests.

## Private test

Use a dedicated Supabase project. Run setup.sql in its SQL editor. The generated migration defaults to private and grants no direct access to score tables. Add each tester in the SQL editor with the following statement, substituting the invited address privately.

```sql
insert into wordrise_private.testers(email) values ('tester@example.com') on conflict do nothing;
```

In Supabase Auth set the site URL to the GitHub Pages game URL and enable email login. Keep the default confirmation and sign-in link templates. The browser requests a one-time link with PKCE. Open the newest link on the same device in the same browser, with site storage enabled. The game removes the temporary code from the URL, exchanges it for a session and opens the private board.

Use project team addresses while testing with the default sender. See [Supabase email sign-in](https://supabase.com/docs/guides/auth/auth-email-passwordless) and [email delivery](https://supabase.com/docs/guides/auth/auth-smtp). Before allowing other addresses configure a production SMTP sender, rate limits and abuse protections.

Only put the project URL and publishable key in config.js. Never publish a service-role key, management token, database password or tester address. With previewOnly enabled, open the game with ?preview=1 for sign-in. The database independently enforces the allowlist. The URL flag is for showing the controls. For an approved public launch, set open_play to true in wordrise_private.settings and set previewOnly to false.

## Score rules

Players sign in by email. Account wins follow their Supabase user ID, with a generated nickname. The first verified daily win counts. Public sharing is off by default for each day. Ranking uses fewest moves, then fewer hints. Equal scores tie. The board shows the top 20 places and your own row. Only the owner can see their own move history. The server checks the date, replays the transfers and requires all three endings. Hint counts are client-reported. This is a casual leaderboard.

Regenerate setup.sql with `node supabase/generate.cjs` whenever puzzle rules or the schedule change. The move table is derived from the same transfer function and curated dictionary used in the game.

## Local checks

With Node 26, Playwright, Chromium and @electric-sql/pglite 0.6.3 available, run `node tests/database.cjs`. It applies the migration in an isolated PostgreSQL instance and exercises grants, tester restrictions, unauthenticated requests, tie ranking, visibility and invalid moves. With the local game server running, run `node tests/online.cjs`. That suite uses the bundled Supabase client with intercepted email and RPC transport, separate browser contexts, and the same database migration. It sends no real emails and creates no hosted data.
