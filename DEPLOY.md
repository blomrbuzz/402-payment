# Deploy blomr to GitHub + Vercel

**Zero command line. No git bash. Just point-and-click.**

You'll do this in two parts:
- **Part A** — Upload the folder to GitHub using the web uploader (or GitHub Desktop if you prefer).
- **Part B** — Connect that GitHub repo to Vercel, which auto-builds and gives you a live URL.

Total time: ~10 minutes.

---

## Part A · Upload to GitHub (no git bash)

### Option 1 — Drag-and-drop on github.com (easiest)

1. Go to **https://github.com** and sign in (or create an account — free).
2. Click the **`+`** icon in the top-right → **New repository**.
3. Fill it in:
   - **Repository name**: `blomr` (or whatever you want)
   - **Public** (required for free Vercel deploys)
   - Leave "Add a README" **unchecked**
   - Click **Create repository**
4. On the empty repo page, click **"uploading an existing file"** (it's a blue link in the middle of the page).
5. **Unzip** the `blomr.zip` file on your computer if you haven't already.
6. **Important — do not upload `node_modules`.** If you see a `node_modules` folder inside `blomr/`, delete it first. (You won't see one in this zip — it's already excluded. Just double-check.)
7. Open the unzipped `blomr` folder. Select **everything inside it** (Ctrl+A on Windows / Cmd+A on Mac) — not the outer `blomr` folder itself, but all the files and subfolders inside.
8. **Drag them all** into the GitHub upload box.
9. Wait for the upload to finish (can take 1–2 minutes).
10. Scroll down → in the "Commit changes" box type something like `initial commit` → click **Commit changes**.

Done. Your code is on GitHub.

> ⚠️ **If GitHub says "file too large"** — you've probably got `node_modules` in there. Delete it and re-upload.

### Option 2 — GitHub Desktop (if drag-and-drop fails)

1. Download **GitHub Desktop** from https://desktop.github.com — install it, sign in.
2. Inside the app: **File → Add local repository** → pick the unzipped `blomr` folder.
3. It'll say "this isn't a repo, create one?" — click **Create a repository**.
4. Click **Publish repository** in the top bar. Uncheck "Keep this code private" if you want the free Vercel tier. Click **Publish**.

Done. Same result as Option 1.

---

## Part B · Deploy to Vercel

1. Go to **https://vercel.com** → click **Sign Up**.
2. Choose **Continue with GitHub** (this is the easiest — it auto-connects your repos).
3. Authorize Vercel to see your GitHub account.
4. Once logged in, click **Add New...** → **Project**.
5. You'll see a list of your GitHub repos. Find **`blomr`** → click **Import**.
6. Vercel auto-detects it's a Vite project. You should see:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - Leave all of these alone — they're correct.
7. Click **Deploy**.
8. Wait ~60 seconds. You'll get a live URL like `blomr-xxxx.vercel.app`.

Done. Your site is live.

---

## Updating the site later

Any time you change a file on GitHub (edit on the web, or upload new files), Vercel **auto-rebuilds and redeploys** within a minute. You don't have to do anything in Vercel.

### To edit a file directly on GitHub:

1. Open your repo on github.com → click the file → click the **pencil icon** (top-right).
2. Edit → scroll down → **Commit changes**.
3. Vercel sees the push and redeploys automatically.

### To upload new/replacement files:

1. On your repo page → **Add file → Upload files**.
2. Drag them in → **Commit changes**.
3. Vercel redeploys.

---

## Custom domain (optional)

1. In Vercel, open your project → **Settings → Domains**.
2. Type your domain (e.g. `blomr.xyz`) → **Add**.
3. Vercel shows you DNS records to add at your domain registrar (Namecheap, Cloudflare, etc.).
4. Add the records. Wait ~30 minutes for DNS propagation.

---

## Troubleshooting

**"Build failed" on Vercel?**
- Open the failed build → read the log. Usually it's a missing dependency. Make sure `package.json` and `package-lock.json` both got uploaded.

**Wallet button looks unstyled?**
- Make sure `src/index.css` was uploaded. Tailwind compiles its classes from that file.

**White screen in production, works locally?**
- Hard-refresh (Ctrl+Shift+R / Cmd+Shift+R). Vercel aggressively caches.
- Check browser console (F12) for the actual error.

**Solana wallet won't connect?**
- You need the Phantom browser extension installed (or the mobile Phantom app with WalletConnect).
- Try the Solflare wallet as a fallback — it's also wired up.
