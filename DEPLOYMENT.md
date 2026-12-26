# TEAM UNSOLVED — Setup & Deployment Guide (Android Phone, Beginner Friendly)

Everything below can be done from an Android phone using free apps and free tiers.
No payment card is required for any service in this guide.

---

## PART A — Prepare the backend (Supabase) — about 20 minutes

### 1. Create a free Supabase account
1. Open Chrome on your phone and go to **https://supabase.com**
2. Tap **Start your project** → sign up with your **Google account** (easiest on Android).
3. Choose the **Free** plan (no card needed).
4. Tap **New project**:
   - Name: `team-unsolved`
   - Database password: tap **Generate** and **save it somewhere safe** (notes app).
   - Region: choose the closest one (e.g. Mumbai/Singapore).
5. Wait ~2 minutes for the project to be created.

### 2. Create the database tables
1. In your Supabase project, open the **SQL Editor** (icon in the left menu).
2. Tap **+ New query**.
3. Open the file `supabase/schema.sql` from this project, copy ALL of it, paste it
   into the SQL editor, and tap **Run**.
4. You should see "Success". This creates the tables, security rules, the `logos`
   storage bucket, and the two empty group-link settings.

### 3. Get your website keys
1. Go to **Project Settings** (gear icon) → **API**.
2. Copy these two values and keep them ready:
   - **Project URL** (looks like `https://abcdefgh.supabase.co`)
   - **anon public** key (a long string)

These two are SAFE to use in the website — they are the "public" key.
**Never** copy the `service_role` key anywhere.

### 4. Create your private admin account
1. In Supabase, open **Authentication** → **Users**.
2. Tap **Add user** → **Create new user**.
3. Enter YOUR email and a strong password (save it — this is your dashboard login).
4. Leave "Auto Confirm User" **ON** so you can log in immediately.

That is the ONLY admin account. Only people you add here can open the dashboard.

---

## PART B — Upload the project to GitHub — about 15 minutes

### Option 1 (easiest on Android): the GitHub website
1. Go to **https://github.com** and sign in (create a free account if needed).
2. Tap **+** (top right) → **New repository**.
   - Name: `team-unsolved`
   - Keep it **Public** (Vercel free works fine with public repos).
   - Tap **Create repository**.
3. On the next page, tap **uploading an existing file**.
4. Upload **every file and folder** of this project exactly as they are:
   `index.html`, `package.json`, `vite.config.js`, `.env.example`, `src/` (all files
   inside), `supabase/schema.sql`, `README.md`, `DEPLOYMENT.md`, `.gitignore`.
5. Tap **Commit changes**.

### Option 2: the free "GitHub" app or "MGit"/"Termux" if you prefer — not required.

> **Never** upload your real `.env` file to GitHub. It is already in `.gitignore`.

---

## PART C — Deploy on Vercel (free, no card) — about 10 minutes

### Why Vercel?
- **Free tier: YES** ("Hobby" plan).
- **Payment card: NOT required.**
- Connects directly to GitHub — every push to GitHub updates your site automatically.
- Supports this React + Vite project perfectly, and works together with Supabase
  (which provides the database, auth and uploads).

### Steps
1. Go to **https://vercel.com** and sign up **with your GitHub account**.
2. Tap **Add New** → **Project** → **Import** the `team-unsolved` repository.
3. Vercel auto-detects Vite. Use these EXACT settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. **Environment Variables** — add these two (copy from Supabase Part A.3):
   - `VITE_SUPABASE_URL` = your Project URL
   - `VITE_SUPABASE_ANON_KEY` = your anon public key
5. Tap **Deploy**. After ~1 minute your site is live at
   `https://your-project.vercel.app` 🎉

Your site is now live. Any future changes: edit files on GitHub → Vercel
redeploys automatically.

---

## PART D — Configure your website content

1. Open your live site → go to **/admin** → log in with the account you created
   in Part A.4.
2. Go to the **WhatsApp Groups** tab and paste your two real group links → Save.
   (Until you do this, applicants see a friendly "not configured yet" message.)
3. When registration + logo requests arrive:
   - **Applications** tab: review, Accept/Reject, Edit, decide the final Leader/Member role.
   - Create the logo yourself, then on an Accepted application press
     **UPLOAD LOGO / CREATE PROFILE**, choose the image, pick Leaders or Members.
   - **Profiles** tab: press **PUBLISH** only when you want it public.
     (Accepting or uploading never publishes automatically — it is always manual.)
   - Unpublish or Remove profiles anytime.

---

## PART E — Testing checklist

**Design:** video plays behind all pages & stays mounted when navigating · muted +
looping · emblem and wordmark images load · slogan shows exact special characters ·
layout looks good on a phone screen.

**Registration:** all 6 fields validate with helpful errors · Logo Request has ONLY
Admin Name + Logo Name · both WhatsApp buttons start black/inactive · both turn green
after both fields are filled · `wa.me/94763268455` and `wa.me/94701344952` open the
right chats · the exact prepared message appears (nothing auto-sent) · returning from
WhatsApp keeps the form filled · Submit saves and immediately shows the two group
links you configured in the dashboard.

**Admin:** strangers visiting `/admin` only see a login screen and cannot see any data
(the database RLS blocks them too, not just the page) · you can accept/reject/edit ·
assign final roles · upload logos · publish/unpublish/remove profiles · Leaders and
Members sections on the public site update only with published profiles.

**Public sections:** Team Rules accordion opens/closes smoothly · TikTok bio copy
pastes the exact text · INSHOT MOD hides the URL until the reveal button · the
Open/Download button goes to the exact MediaFire link · watermark placeholder sits
at the bottom without covering content.

**Security:** only published profiles are readable by the public · no secret keys in
the frontend (only the public anon key) · only your Supabase user can manage anything.
