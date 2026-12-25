// Evergreen guide pages. Each entry: slug, title, desc, body (HTML), faq [[q,a]].
const D = 'https://discord.com/oauth2/authorize?client_id=1560480862028439552';
const cta = `<div class="card" style="margin:2rem 0"><h2>Let the bot do it</h2><p>Paste your prompt into <code>/fix</code> in the free Prompt Medic Discord and get a diagnosis plus a rewrite in seconds. 3 free fixes a day.</p><p><a class="btn btn-p" href="${D}" rel="noopener">Add to Discord</a></p></div>`;
module.exports = [
{ slug: 'why-is-chatgpt-ignoring-my-prompt', title: 'Why Is ChatGPT (or Cursor, Claude, Grok) Ignoring My Prompt? 7 Causes and Fixes',
  desc: 'The 7 most common reasons an AI ignores parts of your prompt, with a fix for each: buried instructions, conflicting rules, vague goals, overloaded tasks and more.',
  faq: [['Why does ChatGPT ignore some of my instructions?', 'Usually because the instruction is buried in a long prompt, conflicts with another instruction, is phrased vaguely, or is one of too many tasks in one request. Put the most important rule first, remove conflicts, and split big asks into steps.'],
        ['Does yelling in ALL CAPS help?', 'Rarely. A specific, testable instruction ("respond in under 100 words") works far better than emphasis ("BE CONCISE!!!").'],
        ['Why does the AI forget instructions later in a chat?', 'Long conversations push early instructions out of focus. Restate key constraints, or start a fresh chat with a consolidated prompt.']],
  body: `<p>You wrote clear instructions. The AI did something else. This is almost never random: it is nearly always one of these seven causes.</p>
<h2>1. The key instruction is buried</h2><p>Models weight the start and end of a prompt most. A rule hidden in paragraph four of a wall of context gets skimmed. <strong>Fix:</strong> put the task and hard constraints first, context after.</p>
<h2>2. Two instructions conflict</h2><p>"Be thorough" plus "keep it short" forces the model to pick one. <strong>Fix:</strong> resolve it yourself: "Max 150 words; cover only the top 3 issues."</p>
<h2>3. The goal is not checkable</h2><p>"Make it better" or "clean this up" has no finish line, so the model invents one. <strong>Fix:</strong> define done: "Done = all functions have type hints and no function exceeds 40 lines."</p>
<h2>4. Too many tasks in one prompt</h2><p>Refactor, add tests, update docs, and fix the bug, all at once, means something gets dropped. <strong>Fix:</strong> one task per prompt, or a numbered list with "do step 1 only, then stop."</p>
<h2>5. Negative instructions only</h2><p>"Don't use jargon" tells the model what to avoid, not what to do. <strong>Fix:</strong> pair it with a positive: "Write for a 12-year-old; use everyday words."</p>
<h2>6. No example of the output</h2><p>If format matters, show it. One short example beats three sentences describing a format.</p>
<h2>7. The chat is too long</h2><p>In long sessions, especially in Cursor or ChatGPT, early instructions fade. <strong>Fix:</strong> start a new chat with a single consolidated prompt, or restate the rules.</p>
<h2>Before and after</h2><p><strong>Before:</strong> <code>write a blog post about our app, make it engaging, not too long, SEO friendly, mention features</code></p><p><strong>After:</strong> <code>Write a 600-word blog post announcing [App] to indie developers. Goal: get signups. Structure: hook, problem, 3 features (A, B, C) with one sentence each, CTA. Include the phrase "free invoice tool" in the title and first paragraph. Tone: casual, no buzzwords.</code></p>${cta}` },
{ slug: 'prompt-debugging-checklist', title: 'The Prompt Debugging Checklist: 10 Checks Before You Rewrite Anything',
  desc: 'A practical 10-point checklist for debugging AI prompts that are not working, for ChatGPT, Claude, Cursor, Lovable, Bolt, v0 and agents.',
  faq: [['What is prompt debugging?', 'Systematically finding why a prompt produces the wrong output (missing context, vague goal, conflicting rules, wrong format) and fixing that specific cause instead of rewriting blindly.'],
        ['How do I test if a prompt fix worked?', 'Run the old and new prompt on the same input 2-3 times and compare against a written definition of done.']],
  body: `<p>When a prompt fails, most people rewrite the whole thing and hope. Debug it instead. Run through these checks in order.</p>
<ol>
<li><strong>Is the task in the first sentence?</strong> If the model has to read 200 words to learn what you want, move it up.</li>
<li><strong>Is "done" defined?</strong> Write one sentence that a stranger could use to grade the output.</li>
<li><strong>Is there one task, not five?</strong> Split compound requests.</li>
<li><strong>Did you give the context it can't guess?</strong> Stack, versions, audience, file names, what already exists.</li>
<li><strong>Are there conflicting instructions?</strong> Short vs. thorough, creative vs. exact. Pick one.</li>
<li><strong>Is the output format specified?</strong> JSON schema, bullet count, word limit, code-only.</li>
<li><strong>Is there an example?</strong> One input/output pair fixes most format problems.</li>
<li><strong>Are boundaries set?</strong> For coding tools: which files it may touch, and "don't change anything else."</li>
<li><strong>Did you say what went wrong last time?</strong> "Last attempt rewrote my CSS; only change the JS" is gold.</li>
<li><strong>Is the chat too long?</strong> Start fresh with the consolidated prompt.</li>
</ol>
<h2>Copy-paste template</h2><pre><code>Task: [one sentence]
Context: [stack / audience / what exists]
Constraints: [limits, files allowed, things to avoid]
Output format: [exact shape]
Done when: [testable condition]
Example: [optional input -> output]</code></pre>${cta}` },
{ slug: 'prompt-fix-examples', title: 'Free Prompt Fix Examples: 8 Broken Prompts, Diagnosed and Rewritten',
  desc: 'A gallery of real-world style broken AI prompts for coding, writing and image tools, with the diagnosis and a rewritten prompt you can steal.',
  faq: [['Can I use these prompts?', 'Yes. Copy and adapt any of the rewritten prompts. Swap in your own stack, audience and constraints.']],
  body: `<p>Each example shows a prompt that underperforms, why, and a rewrite. These are illustrative examples in the style of Prompt Medic <code>/fix</code> output.</p>
${[
['Vibe coding: vague feature','make the dashboard look better and add dark mode','"Better" is uncheckable, so the model redesigns everything.','Add a dark mode toggle to the dashboard header (React + Tailwind). Use dark: classes, persist in localStorage. Only change colors, not layout. Done = every card and chart switches without reload. Only edit /components/dashboard and tailwind.config.js.'],
['Bug fix with no evidence','my login is broken fix it','No error, no file, no expected behavior.','Login fails with "401 invalid token" after a successful POST /auth/login. Relevant files: auth.ts, middleware.ts. Expected: redirect to /home with a session cookie. Find the root cause, explain it in 2 sentences, then give the minimal diff.'],
['Lovable/Bolt app spec','build me an app like airbnb','Huge scope, no MVP boundary.','Build an MVP listing page for short-term rentals: grid of 12 mock listings (photo, title, price/night, rating), a city search filter, and a detail page. No auth, no payments yet. Use Supabase for listings table with the fields above.'],
['Summaries that ramble','summarize this article','No length, audience or purpose.','Summarize this article in 5 bullets for a busy product manager. Each bullet under 20 words. End with one line: "Why it matters:".'],
['Email that sounds robotic','write an email asking for a refund','No facts, no tone.','Write a polite but firm 120-word email to Acme support requesting a refund for order #4821 (charged twice on Oct 3). Ask for confirmation within 5 business days. No apologies, no exclamation marks.'],
['Code review that is useless','review my code','No focus, so you get generic advice.','Review this Express route for security issues only: injection, auth bypass, secrets in code. List each issue with line number, severity (high/med/low), and a one-line fix. Skip style comments.'],
['Image prompt mush','cool gaming logo','No subject, style, or constraints.','Flat vector logo for a gaming Discord called "Night Shift": a crescent moon wearing a headset, purple and teal, thick outlines, readable at 64px, no text, transparent background.'],
['Agent that loops','research competitors and make a report','No stopping rule or sources.','Find 5 direct competitors to [product] using their official sites. For each: pricing, main feature, target user, one weakness. Output a markdown table. Stop after 5; do not browse more than 10 pages.'],
].map(([t,b,d,a])=>`<div class="card" style="margin:1rem 0"><h2>${t}</h2><p><strong>Before:</strong> <code>${b}</code></p><p><strong>Diagnosis:</strong> ${d}</p><p><strong>After:</strong> <code>${a}</code></p></div>`).join('\n')}${cta}` },
{ slug: 'best-discord-bot-for-patch-notes', title: 'Best Discord Bot for Game Patch Notes (Valorant, LoL, Apex, Marvel Rivals, Fortnite)',
  desc: 'Want patch notes posted to your Discord automatically? How patch-note bots work, what to look for, and how Prompt Medic posts short summaries for 5 games.',
  faq: [['Is there a Discord bot that posts patch notes?', 'Yes. Prompt Medic auto-posts short summaries of official patch notes for Valorant, League of Legends, Apex Legends, Marvel Rivals and Fortnite to a #patch-notes channel, and /patch fetches the latest on demand.'],
        ['Is it free?', 'Public summaries and /patch are free. Premium ($5/month) adds full breakdowns and /mybuild DMs when a patch touches your mains.']],
  body: `<p>Official patch notes are long. Most players want three things: what got buffed, what got nerfed, and whether their main is affected.</p>
<h2>What to look for in a patch-notes bot</h2><ul><li><strong>Official sources</strong> with a link back, so you can verify.</li><li><strong>Short summaries</strong>, not a raw copy-paste of 4,000 words.</li><li><strong>Auto-posting</strong> to a channel when a new patch drops.</li><li><strong>Per-character alerts</strong> so you only get pinged when it matters.</li></ul>
<h2>How Prompt Medic does it</h2><p>Prompt Medic checks official sources every 30 minutes and posts a TL;DR to <code>#patch-notes</code>: headline changes, buffs, nerfs, and a meta take. Run <code>/patch game:valorant</code> anytime. Premium members can set <code>/mybuild</code> to get a DM when a patch touches their agents, champions, legends, heroes or weapons.</p>
<p>See current examples: <a href="../patches/">latest patch summaries</a>.</p>
<div class="card" style="margin:2rem 0"><h2>Get patch TL;DRs in Discord</h2><p>Join free and follow #patch-notes.</p><p><a class="btn btn-p" href="${D}" rel="noopener">Add to Discord</a></p></div>` },
{ slug: 'cursor-prompting-tips', title: 'Vibe Coding Prompts That Work: 9 Tips for Cursor, Lovable, Bolt and v0',
  desc: 'Practical prompting tips for AI coding tools: scope files, define done, ask for a plan first, paste errors verbatim, and stop the AI from rewriting working code.',
  faq: [['How do I stop Cursor from changing files I did not ask about?', 'Name the files it may edit and add "do not modify any other files." Ask for a plan first and approve it before edits.'],
        ['Should I paste the full error?', 'Yes. Paste the exact error and stack trace verbatim; paraphrasing removes the clues the model needs.']],
  body: `<ol>
<li><strong>Ask for a plan first.</strong> "List the changes you will make, then wait." Approve, then let it code.</li>
<li><strong>Fence the files.</strong> "Only edit src/api/users.ts."</li>
<li><strong>Paste errors verbatim.</strong> Full stack trace, not "it crashes."</li>
<li><strong>Define done as a test.</strong> "Done = npm test passes and /users returns 200."</li>
<li><strong>One feature per chat.</strong> Fresh context beats a 90-message thread.</li>
<li><strong>Say what already works.</strong> "Auth works; don't touch it."</li>
<li><strong>Name versions.</strong> Next.js 15 app router vs pages router changes everything.</li>
<li><strong>Ask for the minimal diff.</strong> Prevents surprise rewrites.</li>
<li><strong>Get a security pass before shipping.</strong> Ask specifically about secrets, auth and input validation, or run <code>/roast</code> on your repo.</li>
</ol>${cta}` },
{ slug: 'vibe-coding-security-checklist', title: 'Vibe Coding Security Checklist: 12 Checks Before You Ship an AI-Built App',
  desc: 'A practical security checklist for apps built with Cursor, Lovable, Bolt, v0 or Claude: leaked keys, missing auth checks, open database rules, unvalidated input and more.',
  faq: [['Is AI-generated code secure?', 'Not by default. AI coding tools optimize for "it works," so they often skip authorization checks, hardcode secrets, or leave database rules open. Review those areas yourself or ask the AI for a dedicated security pass before you ship.'],
        ['How do I check my vibe-coded app for security issues?', 'Search the repo for API keys, confirm every server route checks who the user is and whether they own the data, lock down database rules, validate input on the server, and run a dependency audit. A quick AI review such as Prompt Medic /roast can flag the obvious problems, but verify each finding.'],
        ['Can I ask Cursor or Claude to do a security review?', 'Yes. Ask for a review only, not edits: "List security issues in these files, ranked by severity, with the line and a one-line fix. Do not change any code." Then fix them one at a time.']],
  body: `<p>AI tools make it easy to ship an app in a weekend. They also make it easy to ship your API keys to the whole internet. Run through these 12 checks before you share the link.</p>
<h2>Secrets</h2><ol>
<li><strong>No keys in the frontend.</strong> Anything in client code (React, Next.js client components, Vite <code>VITE_</code> vars) is public. Move paid API calls behind a server route.</li>
<li><strong>No keys in git history.</strong> Search the repo for <code>sk-</code>, <code>api_key</code>, <code>secret</code> and <code>.env</code>. If a key was ever committed, rotate it; deleting the file is not enough.</li>
<li><strong><code>.env</code> is in <code>.gitignore</code>.</strong> Check before your first push, not after.</li>
</ol>
<h2>Auth and data access</h2><ol start="4">
<li><strong>Every server route checks the user.</strong> Not just "is someone logged in" but "does this user own this record."</li>
<li><strong>Database rules are not wide open.</strong> Supabase row-level security on, Firebase rules not set to <code>allow read, write: if true</code>.</li>
<li><strong>Admin pages are protected on the server.</strong> Hiding a button in the UI is not access control.</li>
<li><strong>IDs in URLs are not trusted.</strong> Changing <code>/invoice/41</code> to <code>/invoice/42</code> should not show someone else's invoice.</li>
</ol>
<h2>Input and output</h2><ol start="8">
<li><strong>Validate input on the server.</strong> Client-side validation is a UX feature, not a security one.</li>
<li><strong>No raw SQL built from strings.</strong> Use parameterized queries or your ORM.</li>
<li><strong>No unsanitized HTML.</strong> Search for <code>dangerouslySetInnerHTML</code> and <code>innerHTML</code>.</li>
</ol>
<h2>Shipping</h2><ol start="11">
<li><strong>Rate-limit anything that costs money.</strong> An AI endpoint with no limit is an open tab on your card.</li>
<li><strong>Audit dependencies.</strong> Run <code>npm audit</code> (or your package manager's equivalent) and check that every package the AI added actually exists and is the one you meant.</li>
</ol>
<h2>A prompt for an AI security pass</h2><p>Paste this into Cursor, Claude or ChatGPT with your server files attached:</p>
<pre><code>Review these files for security issues only. Do not edit code.
Check: exposed secrets, missing auth or ownership checks, open database rules,
unvalidated input, SQL or HTML injection, and unmetered paid API calls.
Output: a list ranked by severity, each with file, line, why it matters,
and a one-line fix. If you are unsure, say so instead of guessing.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Get a quick roast first</h2><p>Run <code>/roast</code> with a public GitHub URL in the free Prompt Medic Discord. It reads your README, file tree and key files and returns a score out of 10, the top security issues, bugs and quick wins. AI reviews can miss things or be wrong, so treat it as a first pass, not a pentest. 1 free roast a day.</p><p><a class="btn btn-p" href="${D}" rel="noopener">Add to Discord</a></p></div>` },
{ slug: 'lovable-app-security-checklist', title: 'Lovable App Security Checklist: 10 Checks Before You Publish',
  desc: 'Built your app with Lovable (or Bolt)? Check these 10 things before you share the link: Supabase RLS, exposed keys, edge function auth, storage buckets, admin routes and more.',
  faq: [['Are Lovable apps secure by default?', 'Not always. Lovable generates a working React frontend on Supabase, but whether your data is safe depends on row-level security policies, which keys you expose and how your edge functions check the user. Review those before you publish.'],
        ['Is it OK that my Supabase anon key is in the frontend?', 'Yes, the anon (publishable) key is meant to be public, but only if row-level security is on for every table with policies that limit each user to their own rows. The service_role key must never be in the frontend.'],
        ['How do I test my Lovable app for data leaks?', 'Log out (or open a private window), then try to read or change data through the app and through the Supabase REST endpoint with only the anon key. Then log in as a second test user and try to open the first user\'s records by changing IDs in the URL.']],
  body: `<p>Lovable gets you from idea to a live app in an afternoon. The part it can't decide for you is who is allowed to see which data. Most leaks in AI-built apps come from the same handful of gaps. Run through these before you post the link. Most of them also apply to Bolt, v0 and Cursor apps on Supabase.</p>
<h2>Database (Supabase)</h2><ol>
<li><strong>RLS is ON for every table.</strong> In Supabase, open Table Editor and check each table. A table with RLS off can be read and changed by anyone who has your anon key, and that key is in your frontend.</li>
<li><strong>Policies limit users to their own rows.</strong> RLS on with a policy of <code>true</code> is the same as no RLS. Use checks like <code>auth.uid() = user_id</code> for select, insert, update and delete.</li>
<li><strong>The service_role key is never in the frontend.</strong> Search your project for <code>service_role</code> and any key starting with <code>eyJ</code> or <code>sb_secret_</code>. If one was ever shipped, rotate it.</li>
<li><strong>Storage buckets are not public by accident.</strong> Avatars can be public. Invoices, uploads and IDs should be private with policies.</li>
</ol>
<h2>Server code and keys</h2><ol start="5">
<li><strong>Paid API keys live in edge functions or secrets, not the client.</strong> An OpenAI or Stripe secret key in React code is public.</li>
<li><strong>Edge functions check who is calling.</strong> Verify the user's JWT and that they own the record, not just that a request arrived.</li>
<li><strong>Anything that costs money is rate-limited.</strong> An unlimited AI endpoint is an open tab on your card.</li>
</ol>
<h2>App logic</h2><ol start="8">
<li><strong>Admin pages are protected on the server.</strong> Hiding the button isn't access control. Back admin actions with a role check in a policy or function.</li>
<li><strong>Changing an ID in the URL shows nothing.</strong> Log in as a second test user and try <code>/orders/123</code> from the first user.</li>
<li><strong>Payments are confirmed on the server.</strong> Unlock paid features from a Stripe webhook, never from a "success" page redirect.</li>
</ol>
<h2>A prompt to paste into Lovable</h2>
<pre><code>Do a security review only. Do not change any code yet.
List every Supabase table and whether RLS is enabled, and show its policies.
Flag any table without RLS, any policy that allows all rows, any secret key
used in frontend code, any edge function that doesn't verify the user,
and any storage bucket that is public. Rank by severity with a one-line fix.</code></pre>
<p>Then fix one item per prompt and re-test logged out. For the full list, see the <a href="vibe-coding-security-checklist.html">12-point vibe coding security checklist</a>.</p>
<div class="card" style="margin:2rem 0"><h2>Want the full kit?</h2><p>The <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9) has 25 security checks and 30 copy-paste fix prompts for Lovable, Bolt, Cursor and v0 apps. If your Lovable project syncs to GitHub, the free <a href="../github-action/">Repo Roast GitHub Action</a> scores every pull request and flags leaked secrets and open database rules. Treat both as a first pass, not a pentest.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'supabase-rls-checklist', title: 'Supabase RLS Checklist for Vibe Coders: Is Your Data Public?',
  desc: 'A plain-English Supabase row-level security checklist for apps built with Lovable, Bolt, Cursor or v0: how to tell if your tables are exposed, policy patterns that work, and how to test.',
  faq: [['What happens if RLS is off in Supabase?', 'Anyone with your project URL and anon key, both of which ship in your frontend, can read, insert, update and delete rows in that table through the Supabase API.'],
        ['What is a good default RLS policy?', 'For user-owned data: enable RLS, then add select, insert, update and delete policies that check auth.uid() = user_id. For public read-only data, allow select for everyone and nothing else.'],
        ['How do I test RLS?', 'Call the table with only the anon key and no session (for example from a private window or curl) and confirm you get nothing back. Then log in as a second user and confirm you can\'t see or change the first user\'s rows.']],
  body: `<p>If your app runs on Supabase, row-level security (RLS) is the line between "my data" and "everyone's data." AI tools often create tables first and policies later, or never. Here's how to check yours in about 10 minutes.</p>
<h2>1. Find tables with RLS off</h2><p>Run this in the Supabase SQL editor:</p>
<pre><code>select schemaname, tablename, rowsecurity
from pg_tables where schemaname = 'public' order by rowsecurity, tablename;</code></pre>
<p>Any row with <code>rowsecurity = false</code> is readable and writable with your public anon key. Turn it on: <code>alter table public.your_table enable row level security;</code></p>
<h2>2. Look for policies that allow everything</h2>
<pre><code>select tablename, policyname, cmd, qual, with_check
from pg_policies where schemaname = 'public';</code></pre>
<p>A <code>qual</code> or <code>with_check</code> of <code>true</code> means every user (often including logged-out users) passes. That's fine for a public read-only table, and a leak for anything else.</p>
<h2>3. Use the owner pattern for user data</h2>
<pre><code>create policy "own rows" on public.notes
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);</code></pre>
<p>The <code>with check</code> part stops users from inserting rows that claim to belong to someone else.</p>
<h2>4. Checklist</h2><ul>
<li>RLS is enabled on every table in <code>public</code>.</li>
<li>No policy uses <code>true</code> except on deliberately public, read-only data.</li>
<li>Update and delete policies exist only where users should edit, and they check ownership.</li>
<li>Roles and admin flags can't be changed by the user (no update policy on a <code>role</code> column the user owns).</li>
<li>Views and functions don't bypass RLS (<code>security definer</code> functions check the caller).</li>
<li>Storage buckets have their own policies; RLS on tables doesn't cover files.</li>
<li>The <code>service_role</code> key appears only in server code or edge function secrets.</li>
</ul>
<h2>5. Test it logged out</h2>
<pre><code>curl "https://YOUR_PROJECT.supabase.co/rest/v1/notes?select=*" \\
  -H "apikey: YOUR_ANON_KEY"</code></pre>
<p>Expected result: <code>[]</code> or an error. If you see real rows, that table is public. Run this only against your own project.</p>
<h2>Prompt for your AI tool</h2>
<pre><code>Enable RLS on every table in the public schema. For each table, add policies
so users can only select, insert, update and delete rows where user_id = auth.uid().
Show me the SQL first and wait for approval. Don't change any app code.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>RLS is one of 25 checks in the <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also has 30 copy-paste fix prompts. The free <a href="../github-action/">Repo Roast GitHub Action</a> flags open database rules and leaked keys on every pull request. Building on Lovable? See the <a href="lovable-app-security-checklist.html">Lovable app security checklist</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'firebase-security-rules-checklist', title: 'Firebase Security Rules Checklist for Vibe Coders: Is Your Firestore Open?',
  desc: 'A plain-English Firestore and Firebase Storage security rules checklist for apps built with Cursor, Bolt, Lovable, v0 or FlutterFlow: spot test-mode rules, use the owner pattern, and test logged out.',
  faq: [['Is my Firebase apiKey a secret?', 'No. The Firebase web config, including apiKey, ships in every frontend and is meant to be public. Your security rules are what protect your data, so open rules plus a public config means anyone can reach your database.'],
        ['What does "allow read, write: if true" mean?', 'Every request passes, including from logged-out strangers. Anyone can read, change or delete every document that rule matches.'],
        ['How do I test my Firestore rules?', 'Use the Rules Playground in the Firebase console or the Firebase Emulator Suite. Try a read with no signed-in user and a read as a second user, and confirm both are denied for private data.']],
  body: `<p>Firebase apps are protected by security rules, not by hiding your config. AI tools often start projects in "test mode" or write <code>if true</code> to make an error go away. Here's how to check your rules in about 10 minutes.</p>
<h2>1. Look for rules that allow everything</h2><p>Open Firestore Database › Rules in the Firebase console and search for these:</p>
<pre><code>allow read, write: if true;
allow read, write: if request.time &lt; timestamp.date(...);
allow read, write: if request.auth != null;</code></pre>
<p>The first is open to the world. The second is test mode: open to the world until the date passes, then your app breaks. The third lets <em>any</em> signed-in user read and edit <em>every</em> user's data.</p>
<h2>2. Watch out for the catch-all match</h2><p>Firestore grants access if <strong>any</strong> matching rule allows it. A broad rule like this overrides every careful rule below it:</p>
<pre><code>match /{document=**} {
  allow read, write: if true;
}</code></pre>
<h2>3. Use the owner pattern for user data</h2>
<pre><code>match /users/{userId} {
  allow read, write: if request.auth != null &amp;&amp; request.auth.uid == userId;
}
match /notes/{noteId} {
  allow read, update, delete: if request.auth != null &amp;&amp; resource.data.ownerId == request.auth.uid;
  allow create: if request.auth != null &amp;&amp; request.resource.data.ownerId == request.auth.uid;
}</code></pre>
<p>The <code>create</code> check stops users from writing documents that claim to belong to someone else.</p>
<h2>4. Checklist</h2><ul>
<li>No <code>if true</code> rules except on deliberately public, read-only collections.</li>
<li>No test-mode <code>request.time</code> rules left in production.</li>
<li>No <code>{document=**}</code> catch-all that allows writes.</li>
<li>Private data checks <code>request.auth.uid</code> against the document owner, not just that someone is signed in.</li>
<li>Users can't edit their own <code>role</code>, <code>isAdmin</code> or <code>plan</code> fields.</li>
<li>Cloud Storage has its own rules; Firestore rules don't cover files.</li>
<li>Realtime Database (if used) has no <code>".read": true</code> or <code>".write": true</code> at the root.</li>
<li>Admin SDK and service account keys live only in server code or Cloud Functions, since they bypass rules.</li>
</ul>
<h2>5. Test it logged out</h2><p>Use the Rules Playground in the console, or try a REST read with no auth token against your own project:</p>
<pre><code>curl "https://firestore.googleapis.com/v1/projects/YOUR_PROJECT_ID/databases/(default)/documents/notes"</code></pre>
<p>Expected result: a permission error. If you see real documents, that collection is public. Run this only against your own project.</p>
<h2>Prompt for your AI tool</h2>
<pre><code>Rewrite my Firestore and Storage security rules so users can only read and write
their own documents (ownerId == request.auth.uid). Remove any "if true", test-mode
or catch-all rules. Show me the full rules file first and wait for approval.
Don't change any app code.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>Open database rules are one of 25 checks in the <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also has 30 copy-paste fix prompts. The free <a href="../github-action/">Repo Roast GitHub Action</a> flags open database rules and leaked keys on every pull request. On Supabase instead? See the <a href="supabase-rls-checklist.html">Supabase RLS checklist</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'exposed-api-keys-checklist', title: 'Are Your API Keys Exposed? A 10-Minute Leak Check for Vibe-Coded Apps',
  desc: 'How to tell if your OpenAI, Anthropic, Stripe or Supabase service keys leaked into your frontend or git history, how to fix it with a server route, and why you must rotate the key.',
  faq: [['Is it safe to put my OpenAI key in a VITE_ or NEXT_PUBLIC_ variable?', 'No. Variables with VITE_, NEXT_PUBLIC_, REACT_APP_ or EXPO_PUBLIC_ prefixes are bundled into the JavaScript every visitor downloads. Anyone can open DevTools and copy the key.'],
        ['Which keys are fine to expose?', 'Keys designed for the browser: a Stripe publishable key (pk_live_ / pk_test_), the Supabase anon key (when row-level security is on) and the Firebase web config. Secret keys (sk_live_, sk-, sk-ant-, the Supabase service_role key) must stay on the server.'],
        ['I deleted the key from my code. Am I safe?', 'Not yet. The key is still in your git history and possibly in deployed builds. Rotate it (create a new key and revoke the old one) at the provider, then update your server environment variables.']],
  body: `<p>AI coding tools love to "just make it work" by pasting an API key straight into frontend code. If a secret key ships to the browser, anyone can copy it and run up your bill or read your customers' data. Here's how to check in about 10 minutes.</p>
<h2>1. Search your code for secret key patterns</h2><p>Run this in your project folder (it skips node_modules):</p>
<pre><code>grep -rnE "sk-[A-Za-z0-9_-]{10,}|sk-ant-|sk_live_|rk_live_|service_role|SECRET|PRIVATE_KEY" \\
  --exclude-dir=node_modules --exclude-dir=.git .</code></pre>
<p>Any hit inside <code>src/</code>, <code>app/</code>, <code>components/</code> or <code>pages/</code> (anything that runs in the browser) is a problem.</p>
<h2>2. Check your public env variable prefixes</h2><p>These prefixes mean "put this in the browser bundle": <code>VITE_</code>, <code>NEXT_PUBLIC_</code>, <code>REACT_APP_</code>, <code>EXPO_PUBLIC_</code>, <code>PUBLIC_</code>. A line like <code>VITE_OPENAI_API_KEY=sk-...</code> is a leaked key, even though it lives in <code>.env</code>.</p>
<h2>3. Check what the live site actually ships</h2><p>Open your deployed site, then DevTools › Sources (or Network › JS files) and search for <code>sk-</code>, <code>sk_live_</code> and <code>service_role</code>. This catches keys that came from build settings rather than your repo.</p>
<h2>4. Check your git history</h2><pre><code>git log -p --all | grep -nE "sk-[A-Za-z0-9_-]{10,}|sk_live_|service_role" | head</code></pre>
<p>If a key was ever committed to a public repo, assume it's been scraped. Bots scan GitHub for keys within minutes.</p>
<h2>5. Fix: move the call to a server route</h2><p>The browser calls <em>your</em> endpoint; only the server holds the key:</p>
<pre><code>// app/api/chat/route.ts (Next.js) — the key never reaches the browser
export async function POST(req: Request) {
  const user = await getUser(req);            // 1. require login
  if (!user) return new Response('Unauthorized', { status: 401 });
  if (await overLimit(user.id)) return new Response('Too many requests', { status: 429 }); // 2. rate limit
  const { message } = await req.json();
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: \`Bearer \${process.env.OPENAI_API_KEY}\`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: message }] }),
  });
  return new Response(r.body, { status: r.status });
}</code></pre>
<p>Without the login check and rate limit, your endpoint is a free AI proxy for anyone with curl. Also set a monthly spend limit in the provider dashboard.</p>
<h2>6. Rotate every key that leaked</h2><p>Deleting the line doesn't un-leak the key. Create a new key at the provider, put it in your host's server environment variables (not a public-prefixed one), redeploy, then revoke the old key.</p>
<h2>Checklist</h2><ul>
<li>No <code>sk-</code>, <code>sk-ant-</code>, <code>sk_live_</code> or <code>service_role</code> strings in browser code or the live bundle.</li>
<li>No secret keys in <code>VITE_</code> / <code>NEXT_PUBLIC_</code> / <code>REACT_APP_</code> / <code>EXPO_PUBLIC_</code> variables.</li>
<li><code>.env</code> is in <code>.gitignore</code>, and no key appears in git history.</li>
<li>AI and payment calls go through a server route that requires login and has a rate limit.</li>
<li>Spend limits are set at OpenAI / Anthropic / your LLM provider.</li>
<li>Any key that ever leaked has been rotated and the old one revoked.</li>
</ul>
<h2>Prompt for your AI tool</h2>
<pre><code>Find every place this app uses a secret API key in code that runs in the browser
(including VITE_/NEXT_PUBLIC_/REACT_APP_ env vars). Move each call to a server
route that requires a logged-in user and rate-limits per user, reading the key from a
server-only env var. List every file you change and wait for approval first.
Don't change the UI.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>Leaked keys are one of 25 checks in the <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also has 30 copy-paste fix prompts. The free <a href="../github-action/">Repo Roast GitHub Action</a> flags leaked secrets and missing auth checks on every pull request. Using a database too? See the <a href="supabase-rls-checklist.html">Supabase RLS</a> and <a href="firebase-security-rules-checklist.html">Firebase rules</a> checklists.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'bolt-app-security-checklist', title: 'Bolt.new App Security Checklist: 10 Checks Before You Deploy',
  desc: 'A 10-point security checklist for apps built with Bolt.new: exposed VITE_ keys, Supabase RLS, auth on every page and API call, Stripe webhooks, and a copy-paste prompt to make Bolt fix it.',
  faq: [['Are Bolt.new apps secure by default?', 'Not automatically. Bolt generates working code fast, but it will happily put secret keys in VITE_ variables, skip row-level security on your database, or only hide admin pages in the UI. You have to check and ask for those fixes explicitly.'],
        ['Is it safe to put API keys in Bolt environment variables?', 'Only browser-safe keys. Bolt projects are usually Vite apps, and every VITE_ variable is bundled into the JavaScript visitors download. Secret keys (OpenAI, Stripe secret, Supabase service_role) must live in a server function, such as a Supabase Edge Function or a Netlify function.'],
        ['How do I make Bolt fix security issues?', 'Give it one issue at a time with a clear scope and a definition of done, for example: "Enable RLS on the todos table so users can only read and write their own rows. Only change the SQL migration. Done = a logged-out request returns no rows." The prompt at the end of this guide is a good start.']],
  body: `<p>Bolt.new can take you from a prompt to a deployed full-stack app in an afternoon. That speed is the point, and also the risk: the app works in the preview, so it feels done. Run these 10 checks before you share the link.</p>
<h2>1. No secret keys in VITE_ variables</h2><p>Bolt projects are usually Vite apps. Anything in a <code>VITE_</code> variable ends up in the browser bundle. The Supabase anon key is fine there (if RLS is on). An OpenAI key, Stripe secret key (<code>sk_live_</code>) or Supabase <code>service_role</code> key is not. Search your project for <code>VITE_</code> and check every value.</p>
<h2>2. Secret calls go through a server function</h2><p>If the app calls OpenAI, Stripe or any paid API, that call belongs in a Supabase Edge Function (or a Netlify function) that reads the key from server-side secrets. The browser calls your function; your function calls the API.</p>
<h2>3. Row-level security is ON for every Supabase table</h2><p>The anon key is public, so RLS is the only thing stopping a stranger from reading your whole database. In Supabase › Table Editor, every table should show RLS enabled, with policies like <code>auth.uid() = user_id</code>. Details: <a href="supabase-rls-checklist.html">Supabase RLS checklist</a>.</p>
<h2>4. Test logged out</h2><p>Open the deployed site in a private window. Visit <code>/dashboard</code>, <code>/admin</code>, <code>/settings</code> directly. If you see data, so can everyone.</p>
<h2>5. Admin means a server check, not a hidden button</h2><p>Hiding the admin link in the UI does nothing. Admin-only reads and writes need an RLS policy or server function that checks the user's role.</p>
<h2>6. Users can only touch their own records</h2><p>Log in as user A, copy an ID from a URL or network request, log in as user B and try it. If B can load or edit A's record, add an ownership policy.</p>
<h2>7. Stripe: trust the webhook, not the redirect</h2><p>Don't mark an order paid because the user landed on <code>/success</code>. Grant access from a verified Stripe webhook (signature checked with the webhook secret) in a server function.</p>
<h2>8. Validate input on the server</h2><p>Form checks in React are for UX. Lengths, types and allowed values must also be enforced in the database (constraints) or server function.</p>
<h2>9. Rate-limit anything that costs money</h2><p>An AI endpoint with no login check and no rate limit is a free proxy for anyone with curl. Require auth and cap requests per user; set a spend limit at your AI provider.</p>
<h2>10. Clean up before you deploy</h2><p>Remove test users, seed data with real emails, debug <code>console.log</code>s of tokens, and any "temporary" open policies like <code>using (true)</code>. Make sure <code>.env</code> isn't committed if you export to GitHub.</p>
<h2>Prompt for Bolt</h2>
<pre><code>Security pass, one step at a time. First, list (don't change) every place
this app uses a secret key in browser code or a VITE_ variable, every Supabase
table without RLS, and every page or action that works when logged out.
Wait for my approval. Then fix ONE item per message, only touching the files
needed, and tell me how to verify it (e.g. a logged-out request returns 401).</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>These checks are part of the 25-point <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also has 30 copy-paste fix prompts. If you export to GitHub, the free <a href="../github-action/">Repo Roast GitHub Action</a> flags leaked secrets and missing auth checks on every pull request. Built with another tool? See the <a href="lovable-app-security-checklist.html">Lovable checklist</a>, <a href="firebase-security-rules-checklist.html">Firebase rules checklist</a> and <a href="exposed-api-keys-checklist.html">API key leak check</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'replit-app-security-checklist', title: 'Replit Agent App Security Checklist: 10 Checks Before You Deploy',
  desc: 'A 10-point security checklist for apps built with Replit Agent: Replit Secrets vs. frontend code, public Repls, Express/Python API auth, Postgres ownership checks, session secrets, and a copy-paste fix prompt.',
  faq: [['Are Replit Agent apps secure by default?', 'Not automatically. Replit Agent builds a working frontend and backend quickly, which often means API routes without login checks, queries that look up records by ID without checking the owner, or fallback session secrets hardcoded in server files.'],
        ['Are Replit Secrets safe from visitors?', 'Yes, as long as you only read them in server code (Express, Flask, FastAPI, Next.js server routes). If you copy a secret into a VITE_ or NEXT_PUBLIC_ variable or return it from an API endpoint, it ships to every browser.'],
        ['If my Repl is public, can people see my Secrets?', 'No, Replit hides the Secrets tool from viewers. However, anyone can read all of your source files, any .env file you created, and any local SQLite database file in the workspace. Keep production apps in private Repls and never commit .env.']],
  body: `<p>Replit Agent can spin up a full-stack app with a Postgres database and deploy it to <code>*.replit.app</code> in minutes. Because the preview works right away, it is easy to ship with wide-open API routes or missing ownership checks. Run these 10 checks before you share the URL.</p>
<h2>1. Secret keys live in Replit Secrets, read only on the server</h2><p>Put <code>OPENAI_API_KEY</code>, <code>STRIPE_SECRET_KEY</code>, <code>DATABASE_URL</code> and <code>SESSION_SECRET</code> in the Replit Secrets pane, never hardcoded in code or a <code>.env</code> file. Never prefix a secret with <code>VITE_</code> or <code>NEXT_PUBLIC_</code>, because Vite and Next.js bundle those into client JavaScript.</p>
<h2>2. Check if your Repl is public</h2><p>Public Repls expose every file in the workspace, including local SQLite files and accidental <code>.env</code> files. Use a private Repl for any real app, and keep <code>.env</code> in <code>.gitignore</code> if you push to GitHub.</p>
<h2>3. Require auth on every backend API route</h2><p>Replit Agent often builds a React frontend talking to an Express or FastAPI server, and protects the page in React while leaving <code>/api/users</code>, <code>/api/projects</code> or <code>/api/admin/*</code> open to anyone with <code>curl</code>. Put an auth middleware on every private route.</p>
<h2>4. Check row ownership in every database query</h2><p>Look at your Drizzle, Prisma or SQL queries for <code>GET</code>, <code>PATCH</code> and <code>DELETE</code> by ID. Always scope to the logged-in user (e.g. <code>WHERE id = $1 AND user_id = $2</code>), not just <code>WHERE id = $1</code>. Test by logging in as user A, copying a record ID, and requesting it as user B.</p>
<h2>5. Never trust userId or role from the request body</h2><p>Read the current user and role from the verified server session or JWT, never from <code>req.body.userId</code>, query params, or a client-sent <code>isAdmin</code> flag.</p>
<h2>6. Set a real SESSION_SECRET and safe cookies</h2><p>AI-generated Express apps often include <code>process.env.SESSION_SECRET || "dev-secret"</code>. Remove the fallback so the server refuses to start without a real random secret in Replit Secrets, and set cookies with <code>httpOnly: true</code>, <code>secure: true</code> and <code>sameSite: "lax"</code> in production.</p>
<h2>7. Test logged out in an incognito window</h2><p>Open your deployed <code>.replit.app</code> URL in a private window. Visit <code>/dashboard</code>, <code>/admin</code> and your <code>/api/*</code> endpoints directly. Every private route should return <code>401</code> or redirect to login.</p>
<h2>8. Stripe: verify the webhook signature on the raw body</h2><p>Never upgrade a user's plan just because they landed on <code>/success</code>. Handle <code>checkout.session.completed</code> in a dedicated webhook route that verifies <code>stripe-signature</code> against the raw request body using <code>STRIPE_WEBHOOK_SECRET</code>.</p>
<h2>9. Rate-limit anything that costs money</h2><p>If your app calls OpenAI, Anthropic or an email API, require login and add a per-user rate limit on the server route, plus a monthly spend cap in the provider dashboard.</p>
<h2>10. Remove debug routes and seed accounts before deploying</h2><p>Delete temporary <code>/api/debug</code> or <code>/api/seed</code> endpoints, hardcoded test admin passwords, and <code>console.log</code> statements that print tokens, cookies or user emails.</p>
<h2>Prompt for Replit Agent</h2>
<pre><code>Security audit, one step at a time. First, list (don't edit yet):
1) Every /api route missing a server-side auth check
2) Every DB query by ID that doesn't filter by the session user's ID
3) Any hardcoded secret, fallback SESSION_SECRET, or VITE_ secret key
4) Any route trusting req.body.userId or req.body.role
Wait for my approval, then fix one item per step and tell me how to test each with curl.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>These checks are part of the 25-point <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also has 30 copy-paste fix prompts. If you sync your Repl to GitHub, the free <a href="../github-action/">Repo Roast GitHub Action</a> flags leaked secrets and missing auth checks on every pull request. Built with another tool? See the <a href="bolt-app-security-checklist.html">Bolt.new checklist</a>, <a href="lovable-app-security-checklist.html">Lovable checklist</a> and <a href="exposed-api-keys-checklist.html">API key leak check</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'v0-app-security-checklist', title: 'v0 App Security Checklist: 10 Checks Before You Ship to Vercel',
  desc: 'A 10-point security checklist for Next.js apps built with Vercel v0: NEXT_PUBLIC_ key leaks, unprotected Server Actions, Route Handler auth, Supabase RLS, Stripe webhooks, and a copy-paste audit prompt.',
  faq: [['Are Vercel v0 apps secure by default?', 'No. v0 generates clean Next.js App Router UI and starter routes quickly, but it often skips auth checks inside Server Actions and /api Route Handlers, trusts client-supplied userIds, or leaves database tables open until you explicitly harden them.'],
        ['Are Next.js Server Actions automatically protected by middleware or login?', 'No. Every Server Action ("use server") compiles to a public HTTP POST endpoint that anyone can call directly with curl. You must verify the user session and ownership inside every Server Action itself, not just hide the button in the UI.'],
        ['Which environment variables are safe to prefix with NEXT_PUBLIC_?', 'Only keys meant for the browser, like a Stripe publishable key (pk_live_) or a Supabase anon key when row-level security is enabled. Never put OpenAI, Anthropic, Stripe secret (sk_live_), database URLs, or Supabase service_role keys in NEXT_PUBLIC_ variables.']],
  body: `<p>Vercel v0 turns a prompt into a polished Next.js App Router app in minutes. Because the UI looks production-ready right away, it is easy to hit Deploy before checking what happens behind the buttons. Run these 10 checks before you share your Vercel link.</p>
<h2>1. No secret keys in NEXT_PUBLIC_ variables</h2><p>Anything prefixed with <code>NEXT_PUBLIC_</code> is inlined into the browser JavaScript bundle. Keep OpenAI, Anthropic, Stripe secret (<code>sk_live_</code>), Resend, database URLs and Supabase <code>service_role</code> keys in server-only Vercel Environment Variables, and read them only in Server Components, Route Handlers or Server Actions.</p>
<h2>2. Authenticate inside every Server Action</h2><p>Any function marked <code>"use server"</code> is a public POST endpoint. Hiding a button in React does not protect it. At the top of every Server Action, fetch the current session on the server and return an error if the user is not signed in.</p>
<h2>3. Check auth and ownership in every /api Route Handler</h2><p>Open every <code>app/api/**/route.ts</code> file. Verify the session on the server, then scope every database query to that user (e.g. <code>WHERE id = $1 AND user_id = $2</code>) so user A cannot read, edit or delete user B's records by swapping an ID.</p>
<h2>4. Never trust userId, role or price from the client</h2><p>Read <code>user.id</code> and admin flags from the verified server session or database, never from form data, request JSON, or query params. For checkout, look up the Stripe price ID on the server instead of accepting an amount from the browser.</p>
<h2>5. Do not rely on middleware.ts alone for authorization</h2><p>Middleware is great for redirects, but treat it as convenience, not your only security boundary. Always enforce auth checks in your data access layer, Server Actions, and Route Handlers so no route or Server Component can accidentally bypass it.</p>
<h2>6. Enable Row-Level Security (RLS) on Supabase or Neon tables</h2><p>If v0 wired up Supabase or Postgres, confirm RLS is enabled on every user table and that policies compare <code>auth.uid()</code> to the row owner. See the <a href="supabase-rls-checklist.html">Supabase RLS checklist</a> for exact SQL checks.</p>
<h2>7. Validate all inputs on the server</h2><p>Validate Server Action arguments and Route Handler bodies with Zod (or strict type/length checks) before touching the database or external APIs. Never pass raw client JSON straight into an ORM <code>update()</code> call, or callers can overwrite fields like <code>plan</code> or <code>isAdmin</code>.</p>
<h2>8. Verify Stripe webhooks on the raw request body</h2><p>In <code>app/api/webhooks/stripe/route.ts</code>, read <code>await req.text()</code> (not <code>req.json()</code>) and verify the <code>stripe-signature</code> header with <code>STRIPE_WEBHOOK_SECRET</code> before upgrading a user's plan.</p>
<h2>9. Rate-limit AI and email routes</h2><p>If your v0 app wraps OpenAI, Anthropic, Grok or an email sender, require login and add a per-user rate limit (e.g. Upstash Ratelimit) plus a monthly spend cap in the provider dashboard so one bot cannot drain your credits overnight.</p>
<h2>10. Test logged out in an incognito window</h2><p>Open your deployed <code>.vercel.app</code> URL in a private window. Visit <code>/dashboard</code>, <code>/admin</code> and send a direct <code>curl</code> request to your <code>/api/*</code> routes. Every private route should redirect or return <code>401</code>, and DevTools Sources should show zero secret keys.</p>
<h2>Prompt for v0 (or Cursor on your exported repo)</h2>
<pre><code>Security audit this Next.js App Router project, one step at a time. First, list (don't edit yet):
1) Any secret key in NEXT_PUBLIC_ env vars or client components ("use client")
2) Every "use server" action or app/api/**/route.ts missing a server-side session check
3) Any DB query by ID that does not filter by the authenticated user's ID
4) Any Server Action or route trusting userId, role, or price from client input
Wait for my approval, then fix one item per step and tell me how to test each.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>These checks are part of the 25-point <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which also includes 30 copy-paste fix prompts. Push your v0 project to GitHub and add the free <a href="../github-action/">Repo Roast GitHub Action</a> to catch leaked keys and missing auth checks on every PR. Using another tool? See the <a href="bolt-app-security-checklist.html">Bolt.new checklist</a>, <a href="lovable-app-security-checklist.html">Lovable checklist</a>, <a href="replit-app-security-checklist.html">Replit checklist</a> and <a href="exposed-api-keys-checklist.html">API key leak check</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` },
{ slug: 'stripe-webhook-security-checklist', title: 'Stripe Webhook Security Checklist: 8 Checks Before You Take Payments',
  desc: 'An 8-point security checklist for Stripe webhooks in AI-built apps: raw body signature verification, never trusting /success redirects, idempotency, server-side price IDs, and a copy-paste audit prompt.',
  faq: [['Why does Stripe webhook signature verification fail in Next.js or Express?', 'Stripe signs the exact raw request bytes. If your framework parses the body as JSON before calling stripe.webhooks.constructEvent(), the bytes change and signature verification fails. Use await req.text() in Next.js App Router or express.raw({ type: "application/json" }) on the webhook route before express.json().'],
        ['Can I upgrade a user plan on the Stripe Checkout /success page instead of using a webhook?', 'No. Anyone can visit /success directly in a browser without paying, and real customers often close the tab before the redirect finishes. Always fulfill orders and update plans from a verified checkout.session.completed webhook.'],
        ['What happens if Stripe sends the same webhook event twice?', 'Stripe retries webhooks and guarantees at-least-once delivery, not once-only delivery. Store processed event.id values (or make your database update idempotent) so a retried event does not double-grant credits or send duplicate emails.']],
  body: `<p>AI coding tools can wire up Stripe Checkout in five minutes, but they frequently skip the server-side checks that stop free upgrades, spoofed webhooks, and double-credited accounts. Run these 8 checks before you switch to live mode.</p>
<h2>1. Verify the stripe-signature header on the raw body</h2><p>Always call <code>stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET)</code>. Never parse the JSON first and trust <code>event.type</code> from the request body, or anyone with <code>curl</code> can forge a <code>checkout.session.completed</code> event and grant themselves Pro.</p>
<pre><code>// Next.js App Router: app/api/webhooks/stripe/route.ts
export async function POST(req: Request) {
  const rawBody = await req.text(); // raw text, NOT req.json()
  const sig = req.headers.get('stripe-signature');
  if (!sig) return new Response('Missing signature', { status: 400 });
  const event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  // handle event...
  return Response.json({ received: true });
}</code></pre>
<h2>2. Never upgrade a user on the /success redirect</h2><p>Treat <code>/success</code> as a thank-you UI only. Fulfill purchases and update <code>users.plan</code> exclusively inside your verified webhook handler (<code>checkout.session.completed</code> and <code>invoice.paid</code>).</p>
<h2>3. Look up price IDs and amounts on the server</h2><p>Never accept a raw dollar amount, plan name, or arbitrary <code>priceId</code> blindly from the browser when creating a Checkout Session. Map an allowlisted tier key (like <code>"pro_monthly"</code>) to your server-side Stripe Price ID.</p>
<h2>4. Make webhook handlers idempotent</h2><p>Stripe retries webhooks on timeouts and network hiccups. Record each processed <code>event.id</code> in a unique database column (or use idempotent <code>SET plan = 'pro'</code> updates instead of <code>credits = credits + 100</code>) so retries cannot double-grant credits or send duplicate receipts.</p>
<h2>5. Handle downgrades, cancellations and failed payments</h2><p>Listening only to <code>checkout.session.completed</code> leaves canceled users on Pro forever. Handle <code>customer.subscription.updated</code>, <code>customer.subscription.deleted</code> and <code>invoice.payment_failed</code> so access stays in sync with Stripe.</p>
<h2>6. Keep sk_live_ and whsec_ strictly on the server</h2><p>Never put <code>STRIPE_SECRET_KEY</code> or <code>STRIPE_WEBHOOK_SECRET</code> in <code>NEXT_PUBLIC_</code> or <code>VITE_</code> variables, client components, or git history. Only the publishable key (<code>pk_live_</code>) belongs in browser code. See the <a href="exposed-api-keys-checklist.html">API key leak check</a>.</p>
<h2>7. Use a separate live webhook secret in production</h2><p>The signing secret from <code>stripe listen</code> in local dev (<code>whsec_...</code>) is different from your production endpoint's signing secret in the Stripe Dashboard. Confirm your production host has the live <code>sk_live_</code> key and the production endpoint's <code>whsec_</code> secret.</p>
<h2>8. Return 2xx fast and verify with Stripe CLI</h2><p>Return <code>200</code> quickly once you verify and persist the event so Stripe does not time out and retry. Test your route locally with <code>stripe trigger checkout.session.completed</code> and verify that a request with a bad or missing <code>stripe-signature</code> returns <code>400</code>.</p>
<h2>Prompt for Cursor, Bolt, Lovable or v0</h2>
<pre><code>Audit our Stripe integration, one step at a time. First, list (don't edit yet):
1) Whether the webhook route verifies stripe-signature against the raw request body
2) Any place where /success or client code updates a user's plan or credits directly
3) Whether Checkout Session creation trusts price, amount, or userId from the client
4) Whether webhook handling is idempotent on event.id and handles subscription deletion
Wait for my approval, then fix one item per step and tell me how to test with stripe trigger.</code></pre>
<div class="card" style="margin:2rem 0"><h2>Check the rest of your app</h2><p>These checks are part of the 25-point <a href="../kit/">Vibe Coder Ship-Safe Kit</a> ($9), which includes 30 copy-paste fix prompts. Add the free <a href="../github-action/">Repo Roast GitHub Action</a> to catch leaked Stripe keys and missing auth checks on every PR. Also see the <a href="supabase-rls-checklist.html">Supabase RLS checklist</a>, <a href="v0-app-security-checklist.html">v0 checklist</a>, <a href="replit-app-security-checklist.html">Replit checklist</a> and <a href="exposed-api-keys-checklist.html">API key leak check</a>.</p><p><a class="btn btn-p" href="../kit/">Get the Ship-Safe Kit</a> <a class="btn btn-g" href="../github-action/">Free GitHub Action</a></p></div>` }

,{ slug: 'agents-md-claude-md-guide', title: 'How to Write AGENTS.md and CLAUDE.md Rules Coding Agents Actually Follow',
  desc: 'A practical guide to project instruction files for Claude Code, Cursor, Codex and other coding agents: what belongs in AGENTS.md or CLAUDE.md, what to leave out, and a copy-paste starter template.',
  faq: [['What is the difference between AGENTS.md and CLAUDE.md?', 'Both are plain Markdown files of standing instructions for a coding agent. CLAUDE.md is the project memory file Claude Code loads. AGENTS.md is a shared filename several coding agents look for. If you use more than one tool, keep one source of truth and point the other file at it, or keep the two files in sync.'],
        ['How long should AGENTS.md or CLAUDE.md be?', 'Short enough that every line is a rule the agent can follow. A page of commands, boundaries and conventions beats a long essay. Move background docs elsewhere and link to them.'],
        ['Should I put API keys in CLAUDE.md?', 'No. These files are usually committed to the repo and loaded into the model context. Keep secrets in environment variables or a secret manager, and say in the rules file where config lives without pasting the secret.']],
  body: `<p>Coding agents forget the rules you only said once in chat. A project instruction file, usually <code>AGENTS.md</code> or <code>CLAUDE.md</code> at the repo root, is the standing brief they reread. If that file is vague, the agent improvises. If it is specific, you spend less time undoing surprise refactors.</p>
<h2>1. Say which files the agent may change</h2><p>Name the folders that are in play and the ones that are off limits. <strong>Example:</strong> "Edit <code>src/</code> and <code>tests/</code> only. Do not touch <code>migrations/</code>, generated files, or lockfiles unless asked."</p>
<h2>2. Put the commands that prove a change</h2><p>Agents guess at "make sure it works." Give the exact checks. <strong>Example:</strong> "Before you say done, run <code>npm test</code> and <code>npm run lint</code>. If either fails, fix it or report the failure. Do not skip tests."</p>
<h2>3. Record the stack and versions</h2><p>Without versions, agents mix old and new APIs. Write the framework, router style, and major versions: "Next.js 15 App Router, React 19, Tailwind v4, Supabase JS v2." Point at <code>package.json</code> as the source of truth if versions change often.</p>
<h2>4. Prefer a small diff</h2><p>Add one line that stops drive-by rewrites: "Make the smallest change that solves the request. Do not rename files, reformat unrelated code, or upgrade packages."</p>
<h2>5. Ask for a plan on risky work</h2><p>For anything that touches auth, payments, or more than a couple of files: "List the files you will change and what changes in each, then wait for approval."</p>
<h2>6. Write conventions as do-this, not vibes</h2><p>"Keep it clean" is not a convention. "Use named exports. Put server-only code in <code>src/server/</code>. Return errors as <code>{ error: string }</code>." is.</p>
<h2>7. Leave secrets and long docs out</h2><p>Do not paste API keys, tokens, or customer data. Do not paste the whole README. Link to deeper docs instead, so the rules file stays short enough to follow.</p>
<h2>8. Update the file when a rule keeps getting broken</h2><p>If you correct the same mistake twice in chat, add that correction to the rules file. The file should collect decisions, not aspirations.</p>
<h2>Starter template</h2>
<pre><code># Project rules

## Stack
- Next.js 15 App Router, TypeScript, Tailwind v4
- package.json is the source of truth for versions

## Commands
- Install: npm install
- Test: npm test
- Lint: npm run lint
- Done = tests and lint pass

## Boundaries
- Edit src/ and tests/ only unless asked
- Do not touch migrations/, generated files, or lockfiles
- Smallest diff. No renames, unrelated refactors, or dependency upgrades

## Before risky changes
- If the change touches auth, payments, or more than 2 files: list the plan and wait

## Conventions
- Named exports
- Server-only code stays in src/server/
- Never commit secrets
</code></pre>
${cta}
<p>Related: <a href="cursor-prompting-tips.html">vibe coding prompts that work</a> and the <a href="prompt-debugging-checklist.html">prompt debugging checklist</a>.</p>` }
];
