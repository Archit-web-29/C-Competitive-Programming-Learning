# Ascent · Road to IOI

A personal C++17 practice tracker with 50 topic phases and 500 problems. The first 150 follow CPP150. A fresh browser starts with the first two phases complete. Problem 500 is [Rice Hub, IOI 2011 Day 1](https://oj.uz/problem/view/IOI11_ricehub).

## Run

Open **index.html** with the other files in the same folder. No install, build, login or runtime dependencies are needed. For a stable local origin, run the following from this folder with Python 3, then visit [localhost](http://127.0.0.1:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The tracker works without internet. Statements and submissions use external sites. Some judges require an account or a specific compiler. INOI links open the official PDF at the relevant page. If a PDF viewer ignores the page number, see pages 3 and 5.

## Practice

- Select a title for an abstract, topics, example C++17 syntax and personal notes. Snippets illustrate individual operations and assume surrounding declarations. Follow each judge’s statement for full constraints, interfaces and compiler options.
- Use the arrow beside a problem to visit its judge. Check the box after solving it. Solves are self-reported.
- Finish all ten problems to unlock the next phase. Undoing a solve locks later phases again and preserves their data. Locks are motivational and the catalog is visible in the source.
- Bookmark problems to revisit them. Use Ctrl/Command + K to search unlocked problems. Milestones track the first solved challenge listed for each competition or division. They do not certify official qualification.
- Use the sun or moon to switch themes. Use settings to export and import JSON backups. Review counts before replacing progress.

## Data and privacy

Progress and notes stay in browser local storage. They are never pushed to GitHub. File URLs, browsers, devices and server addresses may use separate storage. Export before moving or clearing browser data. Treat backups as private because they contain plain text notes. Avoid storing secrets. There is no cloud sync.

## Catalog and maintenance

- `roadmap.js` holds the ordered curriculum. IDs are one-based positions. Keep the order stable for saved progress or migrate the versioned data when reordering.
- `app.js` handles rendering, locking, search and validated backup import. `style.css` contains both themes. `summit.png` is the original pixel landscape.
- The sources include [Codeforces](https://codeforces.com/problemset), [CodeChef](https://www.codechef.com/practice), [CSES](https://cses.fi/problemset/), [USACO](https://usaco.org/index.php?page=contests), [IARCS](https://www.iarcs.org.in/inoi/archives.php) and [oj.uz](https://oj.uz/problems). NOI refers to Singapore. Training camp tasks come from the JOI Spring Training Camp. Problem rights remain with their respective organizers.

## Tests

The browser suite uses Python 3, Playwright and an installed Google Chrome. It runs in an isolated context with temporary progress.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright
.venv/bin/python tests/browser.py
```

The tests check catalog structure, browser interactions, saved data, locking, backup validation, the final challenge and responsive layouts. They do not submit solutions or test third-party judge availability.
