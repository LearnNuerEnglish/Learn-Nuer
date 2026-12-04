SETUP (about 15 minutes)
1. supabase.com -> New project (free).
2. SQL Editor: paste setup.sql (put YOUR email in place of YOUR_ADMIN_EMAIL), Run.
3. Authentication -> Users -> Add user: your admin email + a strong password (tick Auto Confirm).
   Authentication -> Providers -> Email: turn OFF "Allow new users to sign up".
4. Project Settings -> API: copy the Project URL and the anon public key into config.js.
   Edit price, payment text, Telegram link and your lesson links in config.js.
5. Put these files in your Vercel site (or a new Vercel project) and deploy.
   Learners: /index.html     You: /admin.html
HOW IT WORKS
Learner registers -> gets a code -> pays by Telebirr and enters the transaction number ->
you open /admin.html, check Telebirr, press Approve -> learner enters code -> lessons unlock.
NOTE: lesson links in config.js are visible to anyone who views the page source.
For paid-only videos use YouTube "Unlisted" links, or ask me for a version that serves lessons from a server.
