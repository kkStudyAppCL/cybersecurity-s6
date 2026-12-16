# KK Learning App - Cyber Security

KK Learning App - Cyber Law · Multidisciplinary subject · Semester IV

The app is a **Progressive Web App (PWA)**: one set of HTML/CSS/JS files that runs in any browser on
Android phones, iPhones, iPads, Android tablets, Windows, macOS, Linux and Chromebooks. Students can
also **install it to the home screen** so it opens full screen like a normal app, and it keeps
needs an internet connection and a student login. The notes are not stored for offline use.

```
cyberlaws-app/
├── index.html            ← the PUBLIC page: only the login. The real app is NOT in this file
├── chapters/             ← ONE FILE PER CHAPTER. NOT uploaded to GitHub: you upload these from the Admin panel (Part E)
├── source/               ← YOUR private readable copy of the whole app (never upload)
├── chapters.json         ← the chapter list with an "enabled" switch for each chapter (see Part E)
├── tools/make-single-file.py ← optional: builds one self-contained file for previews
├── manifest.json         ← app name, icons and colours used when installing
├── sw.js                 ← only removes old offline copies (there is no offline viewing)
├── icons/                ← app icons (192, 512, maskable 512, favicon)
├── terms.html            ← terms of use and copyright (fill in the yellow blanks)
├── privacy.html          ← the privacy notice students read before registering (fill in the yellow blanks)
├── firebase-sync.js      ← OPTIONAL: teacher login, chapter switches and progress sync (Parts C and E)
├── firestore.rules       ← OPTIONAL: database security rules (see Part C)
├── .nojekyll             ← tells GitHub Pages to serve files as they are
└── README.md             ← this guide
```

---

## Part A – Upload and deploy on GitHub Pages (free)

### A1. Create a GitHub account
1. Go to <https://github.com> and click **Sign up**.
2. Choose a username carefully. Your app address will be `https://USERNAME.github.io/REPO-NAME/`.
3. Verify your email.

### A2. Create a repository
1. Top right **+** → **New repository**.
2. Repository name: `cyber-laws-sem4` (lowercase, no spaces).
3. Select **Public**. GitHub Pages is free only for public repositories on a free account.
4. Leave "Add a README" **unticked** (we already have one). Click **Create repository**.

### A3. Upload the files (no software needed)
1. Unzip `cyberlaws-app.zip` on your computer.
2. On the new repository page click **uploading an existing file**.
3. Open the unzipped folder, select **everything inside it** (including the `icons` folder) and drag it into the browser.
   - Upload the **contents**, not the outer folder, so `index.html` sits at the top level of the repository.
   - `.nojekyll` is a hidden file. On Windows enable *View → Show → Hidden items*; on macOS press `Cmd + Shift + .`. If it is missing, create it on GitHub with *Add file → Create new file*, name it `.nojekyll` and commit it empty.
4. Commit message: `First version`. Click **Commit changes**.

### A4. Turn on GitHub Pages
1. In the repository open **Settings → Pages** (left sidebar).
2. **Source**: *Deploy from a branch*.
3. **Branch**: `main`, folder `/ (root)` → **Save**.
4. Wait 1–3 minutes and refresh the page. A box will show **"Your site is live at https://USERNAME.github.io/cyber-laws-sem4/"**.
5. Open that link on your phone and laptop to test.

### A5. Updating the app later (each new chapter)
1. Open the file on GitHub (for example `index.html`) → pencil icon ✏️ → paste the new version → **Commit changes**.
   Or use *Add file → Upload files* to replace files.
2. Chapter files are not on GitHub. Update them in the Admin panel (Part E). The app files need no version number now.
3. The site updates in 1–2 minutes. Students get the update the next time they open the app while online.

### A6. Optional: GitHub Desktop or Git command line
For frequent updates, install **GitHub Desktop** (<https://desktop.github.com>), *File → Clone repository*, copy new
files into the cloned folder, write a summary, click **Commit to main** then **Push origin**.

Command line equivalent:
```bash
git clone https://github.com/USERNAME/cyber-laws-sem4.git
cd cyber-laws-sem4
# copy the new files here
git add .
git commit -m "Add Unit I chapter 1.1"
git push
```

### A7. Optional: custom domain (e.g. cybersecurity.yourcollege.in)
1. Settings → Pages → **Custom domain** → enter the domain → Save.
2. At your domain provider add a **CNAME** record: `cyberlaws` → `USERNAME.github.io`.
3. When the check passes, tick **Enforce HTTPS**. HTTPS is required for installing and for login.

---

## Part B – Install on every device

Share the GitHub Pages link (or a QR code of it) with students.

| Device | How to install |
|---|---|
| **Android phone / tablet** (Chrome, Edge, Samsung Internet) | Open link → browser menu ⋮ → **Install app** / **Add to Home screen**. Chrome often shows an install banner automatically. |
| **iPhone / iPad** (iOS / iPadOS 16.4+) | Open link in **Safari** (also works from Chrome on iOS 16.4+) → **Share** button → **Add to Home Screen** → Add. |
| **Windows / macOS / Linux / Chromebook** | Chrome or Edge: install icon in the address bar (or menu → *Install KK Learning App - Cyber Law*). Safari on macOS 14+: *File → Add to Dock*. Firefox: works in the browser tab. |

The layout adapts automatically: phone (one column), tablet and laptop (wider column, larger text),
light and dark mode, and screen notches / rounded corners.

### Want it in the Google Play Store / Apple App Store? (optional, later)
The same files can be wrapped as store apps:
- **Google Play (easiest):** go to <https://www.pwabuilder.com>, enter your GitHub Pages link, click **Package for stores → Android**. Upload the generated `.aab` in the Google Play Console (one-time USD 25 developer fee).
- **Apple App Store:** PWABuilder's iOS package or **Capacitor** (<https://capacitorjs.com>) generates an Xcode project. Needs a Mac with Xcode and an Apple Developer account (USD 99/year). Apple expects store apps to offer more than a website, so add the chapters, animations and quizzes before you submit.

Stores are not required. The installed PWA already behaves like an app on all platforms.

---

## Part C – Database (recommended: Google Firebase, free Spark plan)

### Do you need a database?
- **Not for now.** Progress ticks are saved on each device (browser `localStorage`). Content lives in the HTML files on GitHub.
- **Add Firebase when** you want progress to follow a student across phone and laptop, quiz scores, or a teacher view later.

### Why Firebase Firestore
- Free tier (Spark plan) is enough for a class or a whole college: 1 GiB storage, 50,000 reads and 20,000 writes per day.
- Works directly from a static GitHub Pages site. No server to maintain.
- Built-in login (e-mail and password) and security rules that decide who may read what.
- Alternative: **Supabase** (PostgreSQL, SQL tables). Good too, but free projects pause after a week without activity, which is a problem during holidays.

### C1. Create the Firebase project
1. Go to <https://console.firebase.google.com> and sign in with a Google account.
2. **Create a project** → name `cyber-laws-sem4` → Google Analytics optional → **Create**.

### C2. Register the web app
1. Project overview → click the **Web** icon `</>`.
2. Nickname `KK Learning App - Cyber Law`. Do **not** tick Firebase Hosting (we use GitHub Pages). **Register app**.
3. Firebase shows a `firebaseConfig = { apiKey: ..., authDomain: ..., ... }` block. Copy these values.
   (The web API key is not a secret. Security comes from the rules in step C5.)

### C3. Turn on sign-in
1. Left menu **Build → Authentication → Get started**.
2. **Sign-in method** tab → **Email/Password** → Enable → Save.
   (Students register with e-mail and password. See Part E.)
3. **Settings → Authorized domains → Add domain** → `USERNAME.github.io` (and your custom domain, if any).

### C4. Create the Firestore database
1. **Build → Firestore Database → Create database**.
2. Location: **asia-south1 (Mumbai)** for the fastest response in India. The location cannot be changed later.
3. Start in **production mode** → Create.

### C5. Paste the security rules
1. Firestore → **Rules** tab.
2. Replace everything with the contents of `firestore.rules` from this folder → **Publish**.
   Each student can read and write only their own document. Everything else is blocked.

### C6. Connect the app
1. Open `firebase-sync.js` and replace each `PASTE_...` value with the values from step C2.
2. `index.html` already loads `firebase-sync.js` and `sw.js` already caches it, so nothing else needs editing.
3. Upload the changed `firebase-sync.js` to GitHub (Part A5).

### C7. Check it works
1. Open the live site, tick two topics.
2. Firebase console → Firestore → **Data**: a `users` collection appears with one document per device, holding a `progress` map.

### Data structure
```
users (collection)
 └── {uid}                      ← one document per student/device
      ├── subject: "cyber-laws-sem4"
      ├── progress: { "1.1": 1796097094000, "2.3": 1796100000000, ... }   ← topic id → time ticked
      └── updated: <server timestamp>
```
Planned additions as chapters arrive: `quizResults/{uid}_{chapter}` for scores, and a `teachers` list for a class dashboard.

### Costs and limits
- Spark plan has no billing account, so it **cannot charge you**. If daily limits are reached, writes pause until the next day.
- One student ticking 24 topics uses about 25 writes. 500 students a day stays well within the free limits.

## Part E – Student login, approval, hits and chapter content (Firebase)

### What students and the teacher get
- **Students register themselves** (full name, e-mail, roll or enrolment number, programme and year, and a password of at least 10 characters; nothing else is collected) and **log in with e-mail and password**. They can also reset a forgotten password by e-mail.
- Nobody sees any notes until the teacher **approves** the registration. If a student is not registered, or is not approved, the login shows: *"Either not registered or if registered registration is not approved by admin. Contact Admin"*.
- The teacher can **un-approve** at any time. A student who is using the app is locked out at once.
- **There is no offline viewing.** The app stores no copy of the notes on the device, and the old offline cache is removed automatically. Notes load only while the student is online, logged in and approved.
- Chapter text is stored in the **Firestore database** and the database rules send it only to approved students and the teacher. It is **not** in your public GitHub files. (Anything you put on GitHub is public.)

### One-time setup (about 20 minutes)
1. Do Part C steps C1 to C4 (Firebase project, web app, Firestore database). In C3 turn on **Email/Password** sign-in (not Anonymous).
2. Firebase console → Authentication → **Users → Add user**: create the teacher account (your e-mail and a strong password).
3. Open `firebase-sync.js`: paste the Firebase config (C2) and set `ADMIN_EMAILS` to your teacher e-mail in **lower case**.
4. Open `firestore.rules`: replace `teacher@example.com` with the same e-mail. In the Firebase console → Firestore → **Rules**, paste the file and **Publish**.
5. Upload the app files to GitHub (Part A): everything in `KK-Cyber-Law-App-for-GitHub.zip` **except the `source` folder**. The public `index.html` contains only the login page.
6. Open the live site and log in with the teacher e-mail. The page says **Publish the app**: choose `app.html` (from the content zip) and press **Publish**. The app opens. Then go to **Home → Admin panel → Chapters and content → Choose files**, select all the chapter files (`ch11.html` … `ch94.html`, `unit1.html`, `unit2.html`, `unit3.html`, `revision.html`) and press **Upload**. Each file shows "published" with its date.
7. Switch on the chapters you want students to see (the On/Off switches on the same tab).

### Updating a chapter later
Admin panel → Chapters and content → choose the changed file (a chapter, or `app.html` for the app itself) → Upload. Students get it the next time they open that chapter. No app update, no GitHub change.

### The Admin panel
- **Registrations:** every registration with name, e-mail, roll number, programme, date, hits and last login, and a **Download list (CSV)** button for your own backup. A tick box **Approved / Not approved** for each (tick to approve, untick to withdraw). Search and filters (All, Not approved, Approved).
- **Live and hits:** how many students are **active now** (app open in the last 2½ minutes) with the **name and e-mail** of each, and the **total hits till date**. A hit is counted each time a logged-in, approved student opens the app.
- **Chapters and content:** upload content, and switch each chapter **On** (students see *Open notes*) or **Off** (students see *Content soon*).
- **Security:** *Trace a leaked copy* (paste text, see whose login it came from) and the *Activity log* of what was done with the teacher login (last 60 actions, cannot be edited).

### Data kept in Firestore
```
students/{uid}   name, email, roll, programme, approved, hits, lastLogin, progress
content/{page}   html (chapter text)          presence/{uid}  name, email, since, ts (heartbeat)
config/chapters  On/Off switches              stats/hits      total
config/published when each file was uploaded
sessions/{uid}   sid (device code), ts          audit/{id}  who, what, target, ts (append-only)
```
Student details are personal data: use them only for approving access, and delete a student's records from the Firebase console when asked.

### Protecting the content (what it does and what it cannot do)
What the app does for logged-in students:
- The notes are **not files**: there is nothing to download from GitHub, and the database sends chapter text only to approved students.
- The page blocks right-click, copy, cut, drag, text selection, and the shortcuts for View Source, Save Page, Developer Tools (F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C). **Printing and Save as PDF still work** (the Print button at the end of each chapter).
- Every printed page and saved PDF carries a faint watermark, "Registered to NAME · e-mail", so a leaked copy can be traced.
- The search engine is told not to index the app. The app is minified and served from the database, not from GitHub.

What no web app can do: a browser must receive the page to show it, so a determined person can still use browser tools, screenshots or a camera. These steps stop casual copying and make leaks traceable. They do not make copying impossible. For stronger control, un-approve the student in the Admin panel.

### Response 38: one login at a time, hidden marks, legal notice, student-data security (CIA)
- **One login at a time.** When a student logs in on a second device, the first device is logged out at once with the message *"You were logged out because your account was opened on another device."* This stops one login being shared by a group.
- **Hidden mark in the notes.** Each approved student sees the notes with invisible characters that stand for a code linked to their account. If a copy of the text turns up somewhere, open Admin → **Security → Trace a leaked copy**, paste it, and the page names the student. Limits: a careful person who retypes the text by hand, or passes it through a tool that strips invisible characters, removes the mark; so *No mark found* proves nothing. The mark does not appear on the teacher login.
- **Legal notice.** `terms.html` (terms of use and copyright; fill in the yellow blanks) is linked from the login page, the registration form (students tick that they accept it), Home, and every printed page carries *For registered students only. Not to be copied or shared.*
- **Student data, by the CIA triad**
  - *Confidentiality:* only four things are asked (name, e-mail, roll number, programme) plus a password that Firebase stores in protected form, and you never see it. Database rules let a student read only their own record, and the teacher read all. Registration, presence and session writes are checked for allowed fields and sizes. Passwords need 10 characters. Notes and data travel over HTTPS only.
  - *Integrity:* a student cannot approve themselves, change their name, e-mail or roll number after registering, or raise their hits by more than one. Every teacher action (approve, un-approve, delete, publish, chapter switches) is written to an activity log that nobody can edit or erase.
  - *Availability:* the *Download list (CSV)* button gives you a backup of registrations (keep it in a safe place; it holds personal data). Keep the content zip as your backup of the notes. Firebase Console → Usage and billing → set a **budget alert**. Keep the teacher e-mail's own password strong, with 2-step verification switched on in Google or your mail provider, because the teacher login can see every record. In Firebase console → Authentication → Settings → keep **Email enumeration protection** on, and set the **password policy** to at least 10 characters.
- **After updating:** paste the new `firestore.rules` into Firebase → Firestore → Rules → Publish; upload the new `index.html`, `firebase-sync.js`, `privacy.html`, `terms.html` to GitHub; publish the new `app.html` in the Admin panel.

### Response 46: uploads or deletes that stay on "Uploading…" (connection check)
**What it means:** the app sent the change to the database and got **no answer at all** (not even a refusal). A refusal by the rules shows an error within a second. No answer usually means one of: the write connection is blocked or cut (ad-blocker, school or office network, proxy, an old cached page), App Check is **enforced** in Firebase but the site key or domain is not accepted, or the API key's website restriction does not include your domain.

**What changed:** the database connection uses a patient mode (long polling) that blocked networks cannot stop; every write gives up after 20 to 40 seconds with a clear reason instead of waiting for ever; the Admin panel upload shows which file it is on; and there is a new **connection check** that tells you which step fails.

**Response 50 – the cause found (App Check error in the console):** the console showed `AppCheck: ReCAPTCHA error (appCheck/recaptcha-error)` while the app was open. App Check keeps a small hidden reCAPTCHA box in the page; when the login page loaded the app, it replaced the whole page and **removed that box**, so App Check could not get its token and database writes waited for ever. `/#check` worked because the app was not loaded there. **The fix is in `index.html` only** (the login page now keeps that box): upload the new `index.html` to GitHub, wait 2 minutes, close the app and open it again in a private window, and press *Check the connection* again. You do **not** need to publish `app.html` again. If a reCAPTCHA error still appears, check in order: the reCAPTCHA key is type **v3** (not v2 or Enterprise); your domain `cyberlaws.kkcampus.in` is listed in that reCAPTCHA site; the **secret** key is saved in Firebase → App Check → your web app; and `APPCHECK_SITE_KEY` in `firebase-sync.js` is the **site** key (not the secret).

**Response 48 update:** if the check passes on `/#check` but fails inside the app (Write: timeout), the app now uses the most patient connection mode (long polling) all the time. `/#publish` now accepts **many files at once**: `app.html`, `ch11.html` … `ch94.html`, `unit1.html` … `unit3.html`, `revision.html`. It shows progress for each file and the exact reason for any failure, so you can publish everything from there, whatever the Admin panel does. If the in-app check still shows ✗ after you upload the new files: open the app, press F12 (on a computer) → Console, press Check the connection again and send me the red lines.

**If the Admin panel says "app.html (could not upload)":** that wording comes from the older app file, which hides the real reason. Use the page `https://YOUR-DOMAIN/#publish` instead: log in as the teacher, choose `app.html`, press Publish. It works without the old app and **shows the exact reason** if it fails (for example `permission-denied` means the published rules do not match your teacher e-mail). Use `/#check` first to see which step fails.

**Do this in order (students do not reinstall):**
1. Open `firebase-sync.js` from the new zip and paste your Firebase config, `ADMIN_EMAILS` and `APPCHECK_SITE_KEY` exactly as in your old copy. Upload it **and** `index.html` to GitHub. Wait 2 minutes.
2. Make sure your browser has the new files: close the app completely, or open the site in a **private window**.
3. Open `https://YOUR-DOMAIN/#check` (for example `https://cyberlaws.kkcampus.in/#check`) and log in as the teacher. This page works even when the app file is stuck. Read the result:
   - **✗ Read from the database:** the rules are not the latest (Firebase → Firestore → Rules → paste `firestore.rules` with your teacher e-mail → Publish); or App Check is enforced but not working; or your domain is missing from Authentication → Settings → Authorized domains.
   - **✓ Read but ✗ Write:** the e-mail inside the published rules is not exactly your teacher e-mail, or the write connection is blocked. Try mobile data instead of Wi-Fi, a private window, and switch off ad-blockers for the site.
   - **✗ Teacher e-mail in firebase-sync.js:** the e-mail you pasted in `ADMIN_EMAILS` is not the one you logged in with (use lower case).
4. **If App Check is the suspect:** Firebase console → App Check → APIs → Cloud Firestore → **Unenforce**, and repeat the check. If it now passes, the reCAPTCHA site key or secret key, or the reCAPTCHA domain list, is wrong (Part E, App Check, steps 1 to 3). Enforce again only after the metrics show verified requests.
5. **API key restriction:** Google Cloud console → APIs & Services → Credentials → your browser key → Website restrictions must list `https://YOUR-DOMAIN/*` (and `https://USERNAME.github.io/*` if you still use it).
6. When both checks show ✓, open the Admin panel → Chapters and content → choose `app.html` → Upload. It now shows the file name, then "1 file(s) uploaded." The Admin panel also has **Security → Check the connection** with the same test.

### Response 55: one app for many subjects (Course setup tab, CSV and file import/export, new-subject kit)

**What changed (login, registration, e-mail check, rules: untouched).** Home, Index, Self-learn and Outcomes are no longer typed into the app. They are drawn from a *course record* that you fill in on **Admin → Course setup**. If no record has been saved, the app shows its built-in copy (Cyber Law here, a blank sample in the kit). Students receive your saved record automatically (no reinstall).

**Why the course record is stored in the database (and not only in an Excel file).** Students must receive it, and the database is already how they receive the notes. Your idea is kept: the units-and-topics table exports to and imports from **Excel (CSV)**, and the whole setup exports to and imports from one **course file**. So you can prepare everything offline in Excel and import it.

**Course setup tab: what is in it**
1. **Save for students / Export to file / Import from file / Discard changes.**
2. **Subject details:** app name (top, browser tab, printed footer), subject title, line under the title, small badges, number tiles (`3 | Credits`), Index intro, Home footer.
3. **Home page cards:** any number of cards (heading + text). Add, delete, move up/down. Text format: blank line = new paragraph; `- ` = bullets; two or more lines with ` | ` = table (first line = heading row); `! ` = highlighted note; `**bold**`; `[text](https://link)`.
4. **Revision card** (tick it if you will upload `revision.html`).
5. **Units and topics table:** **at most 4 units** (2, 3 or 4 all work). Each unit: title, lectures, optional overview file. Each topic: number, title, description, **notes file name**. Add, delete, move up/down. Buttons **Export table to Excel (CSV)** and **Import table from Excel (CSV)**.
6. **Self-learning** (heading, label such as "15 marks", intro, topics, extra cards; leave empty if none) and **Outcomes page cards**.

The app checks before saving: no empty titles, no repeated topic numbers or file names, no reserved names, at most 4 units. Text is shown as plain text (no HTML or scripts can be injected).

**Excel (CSV) columns:** `Section, UnitNo, UnitTitle, Lectures, UnitFile, TopicNo, TopicTitle, Description, NotesFile`. `Section` is `Unit` or `Self`. Export one first, open it in Excel, edit, save as **CSV UTF-8**, import. Topics you import stay "Content soon" until you switch them on in *Chapters and content*.

#### File names and where to save them
| What | Name | Rule |
|---|---|---|
| Whole app | `app.html` | always this name |
| Notes of a topic | the **Notes file** name in Course setup + `.html`, e.g. `ch11.html` | small letters, digits, dashes; max 40 characters |
| Unit overview (optional) | the **Unit overview file** name + `.html`, e.g. `unit1.html` | same rule |
| Revision (optional) | `revision.html` | fixed |

Save them on your computer in a folder like now: `content/app.html` and `content/chapters/ch11.html …`. Upload them (several at once) in **Admin → Chapters and content → Upload**, or on `/#publish`. Each topic row there shows the file it expects (`file: ch11.html`). **Links between notes pages:** a topic with number `2.3` is reached by `#ch-2-3`; a self-learning topic `s1` by `#ch-s-1`; unit overview `unit1` by `#unit-1`; revision by `#revision`.
Blank notes templates are in the kit folder `notes-templates/`.

#### Starting a new subject (everything new)
1. Make a copy of the project folder (use the **kit zip**, it has a blank sample course).
2. New GitHub repository → upload the `app/` files → Settings → Pages → Branch main → custom domain (CNAME) → Enforce HTTPS.
3. New Firebase project (own Auth, Firestore in `asia-south1`, App Check, rules). Edit in the copy: `firebase-sync.js` (config, `ADMIN_EMAILS`, `APPCHECK_SITE_KEY`), `firestore.rules` (teacher e-mail), `manifest.json` (name), and replace the name in `privacy.html`/`terms.html`. The login page name comes from `DEFAULT_COURSE` ("app" and "title") in `index.html` when you build.
4. Build, upload `app.html`, open the app, **Course setup**: fill forms or import a CSV/course file, **Save**.
5. Upload the notes files, switch topics On.

### Response 58: upload any chapter file and the app adopts it (Cyber Security)

This is the Response 55 app (Course setup tab) with chapter adoption added. Nothing was removed.

**What happens when you upload a chapter** (Admin > Chapters > Choose files > Upload; many files at once is fine):
1. The file name can be anything (`ch11.html`, `cfd4668f-ch11.html`, `Ch12 (2).html`). The app turns it into a safe name.
2. The app reads the number and title from the file. Order used: `<meta name="kk:id">`, `kk:title`, `kk:desc`, `kk:unit` lines in `<head>` (optional), then the first `<h1>` ("1.1 Title"), then `<title>` ("Chapter 1.1"), then the file name (`ch11` = 1.1).
3. If the number or file name is already in Course setup, only the notes are replaced (your title and description stay).
4. If it is new, a topic row is added to Course setup in the right unit (Unit I for 1.x, and so on; a unit is created if needed, at most 4). A file with no number goes to Self-learning topics. `unit1.html` becomes the overview page of Unit I; `revision.html` switches the Revision page on.
5. New chapters are switched on if the tick box "Switch new chapters on" is ticked (default). A chapter that already has an On/Off switch keeps it.
6. The Index, Home progress, Admin switches and the Course setup table all show the new chapter at once. Open Course setup afterwards to polish titles, descriptions and unit names.

**Two kinds of chapter file are accepted**
- A complete web page like `ch11.html` (its own styles, quizzes, story player, Excel lab). It is shown exactly as designed inside a protected frame. The page's own top bar is hidden; the app's header, theme, watermark, hidden student mark and Print button are used. The frame cannot reach the login or the database.
- A plain fragment of HTML (the older Cyber Law style). It is placed straight into the app.

**Remove**: each published chapter has a Remove button (deletes the file and takes the topic out of Course setup; upload again to bring it back).

**Limits**: 950 KB per file; names use letters, digits and dashes. In-page links such as `#ch-1-2` work between chapters. Printing from inside the frame uses the frame's own print layout; on iPhone/iPad Safari check it once.

**Files**: `source/index.source.html` (the whole app, with the adoption code), `app/firebase-sync.js` (new `removePage`), `course/cyber-security.course.json` and the CSV (import in Course setup). No change to `firestore.rules`.

**Cyber Security setup**: use the same steps as the new-subject kit: new Firebase project, paste your config and teacher e-mail into `firebase-sync.js` and `firestore.rules`, build with `tools/build-split.py`, upload `app.html`, then upload `ch11.html`. Only facts known from ch11 are filled in (programmes, 2 credits, Unit I topic 1.1); add the rest of the syllabus in Course setup.

### Response 52: a verified student is still shown "E-mail not verified yet" (verification check page)
I could not see why from here, so the login now **retries the recording once**, never waits for ever, and shows the reason if it still fails. There is also a page for the student: **`https://YOUR-DOMAIN/#verify`**. The student opens it, logs in with e-mail and password, and sees a list of ticks and crosses: *Firebase says your e-mail is verified*, *Your login token says verified*, *Your registration record exists*, *Record says verified*, *Approved by the teacher*, and *Recorded your verification just now*. It records the verification itself if it can, and shows the exact reason if it cannot.

**Apply (only two files changed; do not republish `app.html`):** upload the new `index.html` and `firebase-sync.js` to GitHub (paste your Firebase config, `ADMIN_EMAILS` and `APPCHECK_SITE_KEY` into the new `firebase-sync.js` first). Wait 2 minutes. Make sure the Firebase rules are the ones from the Response 51 zip (Firebase → Firestore → Rules → paste → Publish).

**Read the result:**
- *Firebase says verified: no* → the link was not clicked, or was clicked for another address. Resend from the login page, check spam.
- *Login token says verified: false* but Firebase says yes → log out, close the browser tab, and log in again.
- *Record your verification: permission-denied* → the rules in Firebase are not the Response 51 rules, or the teacher e-mail line was changed. Publish the rules again.
- *Record your verification: timeout* → the connection check: open `/#check` as the teacher (Part "Response 46").
- All ticks, but the teacher still sees "not verified" → the teacher's list needs a reload (close and reopen the Admin panel).
Send me the lines with ✗ if it still fails.

### Response 51: four fixes from the dry run
1. **Leftover login in Firebase after "Delete record".** Firebase keeps two separate things: the *record* (Firestore, what the Admin panel shows) and the *login* (Authentication → Users). A web page cannot delete another person's login; only a server can. So the app now does the next best thing: the login is removed automatically **the next time that person tries to log in** (they see the usual "not registered or not approved" message and the login is gone), and a student who deletes their own account (see 4) has the login removed at once. For a student who never returns, remove the login yourself: Firebase console → Authentication → Users → ⋮ → Delete account. (A fully automatic clean-up needs a small server function; it requires Firebase's pay-as-you-go plan, so it is not included.)
2. **"E-mail not verified" still shown after the student clicked the link.** The Admin panel cannot see Firebase's verification status; the app learns it when the student logs in. The rules now check verification themselves, so the Approved box is **always usable**: you can approve at any time, but the student gets in only after verifying (if they log in before verifying, they are told to verify and the link is sent again). The row shows *E-mail verified ✓* after the student's next login attempt.
3. **Student print preview showed only header and footer.** The faint on-screen name pattern was covering the notes when printing. It is now switched off for printing; the printed page still carries the small "Registered to NAME · e-mail" watermark and the footer line. Tested: the student print now has the same content as the teacher's.
4. **Student can delete own account.** Home → **Delete my account** (bottom) → the student types their password → the login is deleted at once and they cannot log in again. The record stays in Admin → Registrations, tagged **"Student himself deleted account"** with the Approved box disabled, until you press **Delete record**. The same e-mail can register again later if needed.

**How to apply (students do not reinstall). Do the steps in this order:**
1. **Rules:** Firebase → Firestore → Rules → paste the new `firestore.rules` with your teacher e-mail → Publish. *Note:* from now on a student who is approved but has **not verified the e-mail** cannot get in; ask any older students to click the verification link (it is sent when they log in).
2. **GitHub:** upload the new `firebase-sync.js` (paste your Firebase config, `ADMIN_EMAILS` and `APPCHECK_SITE_KEY` first) and `index.html`; keep `CNAME`. Wait 2 minutes.
3. **Admin panel (or `/#publish`):** upload the new `app.html`.
4. **Test:** (a) register a test student with a real mailbox, click the link, log in once (blocked message), approve in Admin and log in; (b) print a chapter as the student: the text must show; (c) Home → Delete my account; (d) Admin shows the tag → Delete record; (e) log in as the deleted student to confirm they cannot.

### Response 45: Delete record and approval fixes, and a checklist of every setting
**What changed:** *Delete record* now opens the app's own confirmation box (the browser's pop-up can be blocked or ignored in an installed app), shows *Deleting…* and then *Record deleted.* If the database refuses, the red note now shows the reason, for example *(permission-denied …)*, instead of a vague message. Approval errors show their reason too. A student who is logged in when you delete their record is logged out at once. Students who registered *before* e-mail verification existed now get the verification e-mail the next time they try to log in; until they click it, their row says **Waiting for e-mail verification** and the Approved box stays greyed out.

**If you still see "permission-denied":** the rules in Firebase are not the latest, or the e-mail in them is not exactly your teacher e-mail. Firebase console → Firestore Database → Rules: paste the new `firestore.rules`, replace `teacher@example.com` with your teacher e-mail (lower case, same as in `firebase-sync.js`), **Publish**, then log out and log in again.

**How to apply this update (students do not reinstall):**
1. Firebase → Firestore → Rules: paste the new `firestore.rules` with your teacher e-mail → Publish.
2. GitHub: upload `index.html` and `firebase-sync.js` (first paste your Firebase config, `ADMIN_EMAILS` and `APPCHECK_SITE_KEY` into the new `firebase-sync.js`), plus `privacy.html`, `terms.html` and the `tools` folder if you have not uploaded them. Keep `CNAME`. Do not upload `source`.
3. Open your site as teacher → Home → Admin panel → Chapters and content → choose `app.html` (from the content zip) → Upload.
4. Test: Registrations → *Delete record* on a test student → box appears → *Delete record* → the row disappears.

#### Checklist: every setting, in every place
| Where | What to set |
|---|---|
| `firebase-sync.js` (GitHub) | `firebaseConfig` values from Firebase → Project settings → Your apps; `ADMIN_EMAILS` = teacher e-mail in lower case; `APPCHECK_SITE_KEY` = reCAPTCHA v3 **site** key (or leave `PASTE_…` to keep App Check off) |
| `firestore.rules` (Firebase → Firestore → Rules) | replace `teacher@example.com` with the same teacher e-mail, then **Publish** |
| Firebase → Authentication → Sign-in method | **Email/Password** on; the teacher exists under Users |
| Firebase → Authentication → Settings | **Authorized domains**: `USERNAME.github.io` and your own domain; keep **e-mail enumeration protection** on; password policy minimum 10 |
| Firebase → App Check | reCAPTCHA **secret** key saved; Enforce for Firestore only after the metrics show verified requests |
| reCAPTCHA admin | your own domain and `USERNAME.github.io` in the site's domains |
| Google Cloud → APIs & Services → Credentials → browser key | Website restrictions: `https://yourdomain/*` and `https://USERNAME.github.io/*` |
| GitHub → Settings → Pages | branch `main`, root; custom domain set; **Enforce HTTPS** ticked; `CNAME` file present |
| DNS at your domain provider | one CNAME for the sub-domain pointing to `USERNAME.github.io` (no other records on that name) |
| `privacy.html`, `terms.html` | all yellow [FILL IN] blanks filled |
| Admin panel | `app.html` published; chapter files uploaded; chapters switched On; optional *Access ends on* date |
| Firebase → Usage and billing | budget alert set; teacher e-mail has 2-step verification |

### Response 43: safer page, verified e-mails, access end date, on-screen watermark, idle logout
- **Content Security Policy** (a line in `index.html`): the browser runs scripts only from your own site and Google's Firebase and reCAPTCHA servers, and refuses anything else. It cannot be sent as a header on GitHub Pages, so it is a tag. *If login ever stops working after an update:* open the page, press F12 → Console, and look for a line "Refused to …". Send it to me. As an emergency rollback, delete the line that starts `<meta http-equiv="Content-Security-Policy"` from `index.html` on GitHub.
- **Firebase scripts** are loaded from Google at one fixed version (10.12.2), never "latest", so they cannot change by themselves. (Integrity hashes on dynamically loaded modules are not supported by all browsers, so we rely on the fixed version and the policy above.)
- **E-mail verification.** After registering, the student gets a link by e-mail (spam folder too) and clicks it, then logs in once. Admin → Registrations shows *E-mail verified ✓* or *not verified yet*, and the Approved box stays greyed until the e-mail is verified. Students approved earlier stay approved; the app shows them a bar asking them to verify.
- **Access end date.** Admin → Registrations → *Access ends on* → pick a date → Save date. After that date (end of day) every student is logged out and cannot log in again, and the database stops sending notes. Clear removes the end date. Students you want to keep: change the date.
- **On-screen watermark.** A faint pattern with the student's name and e-mail covers the notes on screen. It comes back within 3 seconds if someone removes it with browser tools.
- **Idle logout.** A student is logged out after 30 minutes without touching the screen.
- **Stronger teacher login (optional).** The rules now accept the teacher by e-mail **or** by a protected *admin flag*. To set the flag once: Firebase console → Project settings → Service accounts → **Generate new private key** (keep the file private). On your computer, with Node installed: `npm i firebase-admin`, then `node tools/set-admin-claim.js key.json teacher@yourmail.in`. Log out and log in again in the app. **Delete the key file afterwards.** Later you may remove the e-mail line from `firestore.rules` so that only the flag counts. Do this only if you are comfortable with it; it is not needed for the app to work.

#### How to apply this update (students do NOT reinstall anything)
Do the steps in this order:
1. **Rules first.** Firebase console → Firestore Database → Rules. Open `firestore.rules` from the zip, replace `teacher@example.com` with your teacher e-mail (lower case), paste everything, **Publish**.
2. **GitHub.** Open your repository. Upload these files from `KK-Cyber-Law-App-for-GitHub.zip` (Add file → Upload files, same names replace the old ones): `index.html`, `firebase-sync.js`, `privacy.html`, `terms.html`, and the `tools` folder. **Before uploading `firebase-sync.js`**, open the new file and paste your Firebase config, your teacher e-mail in `ADMIN_EMAILS` and your App Check site key, copying them from the old copy (the zip file has placeholders). Do **not** upload the `source` folder, and keep the `CNAME` file in the repository. Commit. Wait 2 minutes.
3. **Fill the yellow blanks** in `privacy.html` and `terms.html` if you have not already.
4. **Publish the app.** Open your site, log in as the teacher → Home → Admin panel → Chapters and content → choose `app.html` from `KK-Cyber-Law-Content-to-Publish.zip` → Upload. (The chapter files are unchanged; no need to upload them again.)
5. **Check.** Open the site in a private window: you should see the login page and the footer links. Register a test student with a second e-mail: the verification e-mail should arrive. Click the link, log in once, then approve in Admin and log in as that student: the faint watermark should appear. Delete the test student afterwards.
6. Existing students: nothing to do. Next time they open the app they get the new version. Tell them to look out for a "verify your e-mail" bar.

### Extra protection: Firebase App Check and the privacy notice
**Privacy notice (`privacy.html`).** Open it in any text editor and fill in every yellow **[FILL IN …]** blank (your name, college, contact e-mail, data-centre region, how long you keep data, reply time, date). It is linked from the registration form and from Home, and students tick that they have read it. Adjust the wording if your college has its own policy. This is a template, not legal advice.

**Deleting a student's data.** Admin panel → Registrations → **Delete record** removes the registration, hits and online line. Also delete the login itself in the Firebase console → Authentication → Users. Do this when a student leaves or asks.

**App Check (makes the database answer only your website, not scripts):**
1. Go to <https://www.google.com/recaptcha/admin> → create a site → type **reCAPTCHA v3** → add your website domain (for example `USERNAME.github.io`) → copy the **Site key** and the **Secret key**.
2. Firebase console → **App Check** → Apps → your web app → **reCAPTCHA** → paste the **Secret key** → Save.
3. Open `firebase-sync.js` and paste the **Site key** into `APPCHECK_SITE_KEY`. Upload the file to GitHub.
4. Wait a day while students use the app. Firebase console → App Check → APIs → **Cloud Firestore**: the Metrics show how many requests are **verified**.
5. When almost all requests are verified, press **Enforce** for Cloud Firestore (and for Authentication if the console offers it). **Do not enforce before this**, or students will be locked out. If something goes wrong, press Unenforce.
6. Also restrict your API key: Google Cloud console → APIs & Services → Credentials → your browser key → **Website restrictions** → add your site address.
Testing on your own computer (`localhost`) needs a debug token: the browser console prints it; add it in Firebase console → App Check → Manage debug tokens.

**The main app code is not on GitHub.** The public `index.html` is a small login page. The real app (`app.html`, minified) is stored in the database and is sent only to a student whose registration is approved, or to the teacher. A visitor who is not logged in, or not approved, cannot get it. An approved student's browser still has to receive the app to run it, so it can be seen with browser tools; the steps above only make that hard.

**Changing the app later:** edit `source/index.source.html` (your private copy), run `npm i terser` once, then `python3 tools/build-split.py source/index.source.html dist`. Upload `dist/app.html` in the Admin panel (to change the app) and `dist/index.html` to GitHub (only if the login page changed).

### Good to know
- If Firebase is not set up, the app opens for everyone and says so on Home. Set it up before sharing the link.
- Firebase's free plan is enough for a class. Each logged-in session uses a few dozen reads.
- The Teacher account is only a normal Firebase user. The database rules (not the screen) decide what it may do, so keep its password private.
- `chapters.json` (in the app) still holds a default On/Off list; the Admin panel switches override it.
- `tools/make-single-file.py` builds one all-in-one html file for previews. It has **no** login, so do not share it with students.
- Opening `index.html` by double-clicking will not work: use the hosted site.

---

## Part D – Content roadmap

| Step | What gets added |
|---|---|
| Response 1 | App shell, introduction, evaluation, full topic index, self-learning, outcomes, deployment and database guide |
| Response 33 | Student registration and login, admin approval, active users and total hits, no offline copies, chapter text served only to approved students |
| Response 34 | Content protection: no copy, right-click or source shortcuts for students, watermark on prints, minified app file |
| Response 36 | The main app moved off GitHub into the database: public page is login only |
| Response 37 | Firebase App Check setup, privacy notice page, Delete record in the Admin panel |
| Response 38 | One login at a time, hidden per-student marks and Trace tool, terms and copyright page, fewer registration fields, hardened database rules, activity log, CSV backup |
| Response 43 | Security policy for the page, e-mail verification, access end date, on-screen watermark, idle logout, optional admin flag |
| Response 45 | Delete record and approval fixes (own confirmation box, visible error reasons, lock-out on deletion, verification mail for older registrations), settings checklist |
| Response 46 | Connection check (page `/#check` and Admin → Security), automatic safer connection mode, time limits on writes with clear reasons |
| Response 48 | Patient database connection always on; `/#publish` uploads many files at once |
| Response 50 | Fix: login page keeps the App Check reCAPTCHA box when it loads the app (writes no longer stall) |
| Response 51 | Login removed after deletion, approval no longer waits for the verification flag, student print fix, student can delete own account |
| Response 52 | Verification recording retried and visible; student check page `/#verify` |
| Response 55 | Course setup tab (forms, units/topics table with up/down, Excel CSV and course-file import/export, max 4 units); app drawn from course record; new-subject kit |
| Response 58 | Cyber Security app built on the kit; any uploaded chapter file (complete page or fragment) is read and adopted into Course setup automatically; Remove button |
| Next responses | One chapter at a time: notes, animation, interactive demo, quick quiz (all of Unit I and Unit II (2.1 to 2.8, with overview and revision sheet) and topics 3.1 to 3.6 are published, with Unit III overview; all four self-learning topics (arrest without warrant, jurisdiction, e-commerce taxation, cyber consumers) are published: the course content is now complete, with whole-subject and unit-wise revision sheets) |

**Response 32:** chapters are now separate files with an on/off switch and a teacher login (Part E). **Response 31 additions:** Chapter 1.1 quiz and story answer positions rotated; every chapter now has at least 16 tooltips; every chapter from 1.2 onward has its own "Challenge Zone" page (ordering, matching, spot-the-error or true/false) before the Exam Corner. Zone data lives in the `ZONES` object in `index.html`.

To publish a chapter, upload its file in the Admin panel and switch it On; the topic button changes from "Content soon" to "Open notes".
