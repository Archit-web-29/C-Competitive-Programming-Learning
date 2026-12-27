# Ascent · Road to IOI

A personal competitive programming tracker with 50 topic phases and 500 problems. The first 150 follow CPP150. New guests and accounts start at zero. Problem 500 is [Rice Hub, IOI 2011 Day 1](https://oj.uz/problem/view/IOI11_ricehub).

## Run

Open **index.html** with the other files in the same folder. No install, build, login or runtime dependencies are needed. For a stable local origin, run the following from this folder with Python 3, then visit [localhost](http://127.0.0.1:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Guest practice works offline after loading the files. Statements and submissions use external sites. Some judges require an account or a specific compiler. INOI links open the official PDF at the relevant page. If a PDF viewer ignores the page number, see pages 3 and 5.

## Practice

- Select a title for an abstract, topics, example C++17 syntax and personal notes. Snippets illustrate individual operations and assume surrounding declarations. Follow each judge’s statement for full constraints, interfaces and compiler options.
- For problems 1–100, choose a language in the problem details. The C++ view keeps the original snippet. The other seven show a phase-level example. Submission support varies by judge. Check the linked task before submitting.
- For problems 11–100, expand **Editorial** after trying the problem. Each entry includes an approach, example, and complexity. Space estimates describe the approach and exclude required output.
- Use the arrow beside a problem to visit its judge. Check the box after solving it. Solves are self-reported.
- Finish all ten problems to unlock the next phase. Undoing a solve locks later phases again and preserves their data. Locks are motivational and the catalog is visible in the source.
- Bookmark problems to revisit them. Use Ctrl/Command + K to search unlocked problems. Milestones track the first solved challenge listed for each competition or division. They do not certify official qualification.
- Use the sun or moon to switch themes. Use settings to export and import JSON backups. Review counts before replacing progress.

## Data and privacy

Guest work stays in local storage. The previous version’s data remains available through Settings or Account for manual import. To record past work without a backup, choose **Record previously completed phases** when starting from zero.

On the live site, select **Sign in** and create an account. Use a unique password of 12–128 characters and save it securely. Open **Account → Verify email** to set up recovery. Confirm your current password and enter the code from your inbox. Codes expire in 10 minutes. Check spam if needed. From **Sign in → Forgot password?**, enter your username and verified address. A successful reset signs out all devices. Accounts without a verified address must complete setup while signed in. Sign in with the same username and password on each device. Accounts stay separate from guest data. Sign out on shared devices.

Signed-in progress, bookmarks and notes sync after edits, on focus, and every 30 seconds while visible. Wait for Saving to clear before closing. Pending changes and the login session live in session storage for this tab. Sign in again in new tabs or after 30 days. Sync uses revisions to merge unrelated edits. If two devices edit the same note, the last accepted change wins. Backups contain plain text notes. Avoid storing secrets. Signed-in data is private to each user but accessible to the storage administrator.

## Backend deployment

The static site uses GitHub Pages. Deploy the backend directory separately to Vercel with Node.js 24 and a private Blob store connected to production. The platform injects BLOB_READ_WRITE_TOKEN. The AgentMail integration supplies AGENTMAIL_API_KEY. Provision a sender and configure it in backend/recovery.js for a new deployment. AgentMail processes the destination and recovery code. The app stores verified addresses in private account records. Never commit credentials. For a different host update the origin in backend/api/account.js and the endpoint and site URL in sync.js. The sign-in form is gated by a readiness check. File URLs support guest mode.

The API uses scrypt with individual salts, expiring random sessions stored as hashes, login throttling, validated updates and conditional blob writes. A single account is limited to 3 MB of serialized progress. Recovery uses single-use, hashed codes, per-address limits and a five-attempt cap. Add shared IP throttling before opening registration at large scale.

Admin is an account flag set directly by the service operator in private storage. It is never accepted during public registration or backup import. It opens all phases and search results without changing personal progress or granting access to other accounts. Initial admin credentials require replacement on first login.

## Catalog and maintenance

- `roadmap.js` holds the ordered curriculum. IDs are one-based positions. Keep the order stable for saved progress or migrate the versioned data when reordering.
- `app.js` handles rendering, locking, search and validated backup import. `style.css` contains both themes. `alpine.webp` is the current illustration. Newsreader and DM Sans are served locally with their licenses in `fonts/`.
- `study.js` provides language options and syntax examples. `editorials.js` is keyed by problem number and separate from the editable abstracts.
- The sources include [Codeforces](https://codeforces.com/problemset), [CodeChef](https://www.codechef.com/practice), [CSES](https://cses.fi/problemset/), [USACO](https://usaco.org/index.php?page=contests), [IARCS](https://www.iarcs.org.in/inoi/archives.php) and [oj.uz](https://oj.uz/problems). NOI refers to Singapore. Training camp tasks come from the JOI Spring Training Camp. Problem rights remain with their respective organizers.

## Tests

The browser suite uses Python 3, Playwright and an installed Google Chrome. It runs in an isolated context with temporary progress.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright
.venv/bin/python tests/browser.py
.venv/bin/python tests/study.py
```

The tests check catalog structure, browser interactions, saved data, locking, backup validation, the final challenge and responsive layouts. They do not submit solutions or test third-party judge availability.

For the backend and two-device tests use Node.js 24 or later with the same Python environment.

```sh
npm ci --prefix backend --ignore-scripts
node tests/service.mjs
node tests/recovery.mjs
.venv/bin/python tests/sync.py
```

These tests use an in-memory adapter and do not exercise the production storage account.
