"use strict";

const $ = (selector) => document.querySelector(selector);
const dialog = $("dialog");
const pad = (number, size = 2) => String(number).padStart(size, "0");
const escapeText = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const icons = {
  map: "M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  award:
    "M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 6 5 6M17 5h4q0 6-5 6M12 14v6M7 21h10",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  check: "M4 12l5 5L20 6",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M3 6h18M3 12h18M3 18h18",
  external: "M13 4h7v7m0-7L10 14M9 5H4v15h15v-5",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z",
  settings:
    "M10 2h4l1 3 3-1 3 4-2 2v4l2 2-3 4-3-1-1 3h-4l-1-3-3 1-3-4 2-2v-4L3 8l3-4 3 1zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z",
  flag: "M5 22V4c5-5 9 4 15-1v11c-6 5-10-4-15 1",
};
function icon(key, size = 19, fill = false) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="${fill ? "currentColor" : "none"}"><path d="${icons[key]}"/></svg>`;
}

const problems = phases.flatMap((phase, index) =>
  phase.items.map((item) => ({ ...item, phase: index })),
);
problems.forEach((problem, index) => (problem.id = index + 1));
const checkpoints = [
  "USACO Bronze",
  "ZCO",
  "USACO Silver",
  "USACO Gold",
  "INOI",
  "USACO Platinum",
  "Singapore NOI",
  "JOI Camp",
  "IOI 2011",
];
const key = "ascent.guest.v2";
const legacyKey = "ascent.ioi.v1";
let account = null;
const initial = () => ({
  version: 1,
  solved: [],
  saved: [],
  notes: {},
  light: false,
});
function parseState(raw) {
  const value = JSON.parse(raw);
  const validId = (id) =>
    Number.isInteger(id) && id > 0 && id <= problems.length;
  const validList = (ids) =>
    Array.isArray(ids) &&
    ids.every(validId) &&
    new Set(ids).size === ids.length;
  if (
    value?.version !== 1 ||
    !validList(value.solved) ||
    !validList(value.saved) ||
    typeof value.light !== "boolean" ||
    !value.notes ||
    typeof value.notes !== "object" ||
    Array.isArray(value.notes) ||
    !Object.entries(value.notes).every(
      ([id, n]) =>
        validId(+id) &&
        String(+id) === id &&
        typeof n === "string" &&
        n.length <= 3000,
    )
  )
    throw Error("Invalid progress file");
  return {
    version: 1,
    solved: value.solved,
    saved: value.saved,
    notes: value.notes,
    light: value.light,
  };
}
let state = initial(),
  storageError = false;
try {
  const raw = localStorage.getItem(key);
  if (raw !== null) state = parseState(raw);
} catch {
  storageError = true;
}
function persist() {
  if (account) {
    queueSync();
    updateStatus();
    return;
  }
  try {
    localStorage.setItem(key, JSON.stringify(state));
    storageError = false;
  } catch {
    storageError = true;
  }
  updateStatus();
}
const solved = (p) => state.solved.includes(p.id);
const phaseItems = (i) => problems.filter((p) => p.phase === i);
function unlockedThrough() {
  return account?.admin && !account.expired ? phases.length - 1 : current();
}
function current() {
  return problems.find((p) => !solved(p))?.phase ?? phases.length - 1;
}
let phase = current(),
  page = "Roadmap",
  filter = "All",
  source = "",
  timer;
// Keep other open windows on the same origin in sync.
window.addEventListener("storage", (event) => {
  if (account || event.key !== key || !event.newValue) return;
  try {
    state = parseState(event.newValue);
  } catch {
    return;
  }
  if (dialog.open && $("textarea")) {
    dialog.close();
    toast(
      "Progress changed in another tab. Reopen the problem for the latest notes.",
    );
  }
  phase = Math.min(phase, unlockedThrough());
  render();
  if (dialog.open && $("#results")) results();
});
const pages = { Roadmap: "map", Bookmarks: "bookmark", Milestones: "award" };
function toast(message) {
  clearTimeout(timer);
  $("#notice").textContent = message;
  timer = setTimeout(() => ($("#notice").textContent = ""), 3500);
}
function updateStatus() {
  const percent = state.solved.length / 5;
  $("#overall").innerHTML =
    `<div class="flex between"><strong>Overall progress</strong><b class="purple">${percent}%</b></div>
    <div class="track"><i style="width:${percent}%"></i></div><small>${state.solved.length} of 500 problems solved</small>
    ${storageError ? '<p role="alert">Storage unavailable. Export a backup before leaving.</p>' : ""}`;
}
function renderNav() {
  const next = unlockedThrough();
  $("#tabs").innerHTML = Object.entries(pages)
    .map(
      ([title, symbol]) =>
        `<button data-page="${title}" class="${page === title ? "active" : ""}">${icon(symbol)}${title}${title === "Bookmarks" ? `<small>${state.saved.length}</small>` : ""}</button>`,
    )
    .join("");
  $("#path").innerHTML = phases
    .map((p, i) => {
      const locked = i > next,
        done = phaseItems(i).every(solved);
      return `<button data-phase="${i}" class="${i === phase && page === "Roadmap" ? "active " : ""}${locked ? "locked" : done ? "done" : i === phase || !account?.admin ? "current" : "available"}">
      <span class="node">${done && !locked ? icon("check", 16) : pad(i + 1)}</span>${p.title}${locked ? icon("lock", 14) : ""}</button>`;
    })
    .join("");
  updateStatus();
}
function row(p) {
  const saved = state.saved.includes(p.id);
  return `<div class="row">
    <button class="check ${solved(p) ? "checked" : ""}" aria-pressed="${solved(p)}" aria-label="Solved problem ${p.id}" data-solve="${p.id}">${solved(p) ? icon("check", 16) : ""}</button>
    <span class="number">${pad(p.id, 3)}</span>
    <button class="name" data-detail="${p.id}" title="View details">${escapeText(p.name)}${state.notes[p.id] ? " ✎" : ""}</button>
    <span class="source">${p.source === "Codeforces" ? '<span class="cf"><i></i><i></i><i></i></span>' : icon("flag", 15)}${p.source}</span>
    <button class="bookmark ${saved ? "saved" : ""}" aria-label="Bookmark problem ${p.id}" aria-pressed="${saved}" data-save="${p.id}">${icon("bookmark", 18, saved)}</button>
    <a target="_blank" rel="noopener noreferrer" href="${p.url}" title="Open on ${p.source}" aria-label="Open problem ${p.id} on ${p.source}">${icon("external", 18)}</a>
  </div>`;
}
function collection() {
  const unlocked = unlockedThrough();
  return page === "Roadmap"
    ? phaseItems(phase)
    : problems.filter((p) => state.saved.includes(p.id) && p.phase <= unlocked);
}
function renderList() {
  const items = collection().filter(
    (p) =>
      (!source || p.source === source) &&
      (filter === "All" || solved(p) === (filter === "Solved")),
  );
  $(".list").innerHTML =
    items.map(row).join("") ||
    `<div class="empty">${!collection().length ? "Bookmark an unlocked problem to find it here." : "No problems match these filters."}</div>`;
}
function hero() {
  const p = phases[phase],
    first = phaseItems(phase).find((x) => !solved(x));
  const subtitle =
    phase === 2
      ? "Count characters, compare words, and track streaks."
      : p.topic + " · " + p.items.length + " problems";
  return `<div class="hero">
    <div class="flex label">${icon("flag", 16)} PHASE ${pad(phase + 1)} / 50</div>
    <h1>${p.title}</h1><p>${subtitle}</p>
    <button class="primary" ${first ? 'data-detail="' + first.id + '"' : phase < 49 ? 'data-phase="' + (phase + 1) + '"' : 'data-page="Milestones"'}>${first ? (state.solved.length ? "Continue practice" : "Start practice") : phase < 49 ? "Next phase" : "View milestones"} ${icon("arrow", 17)}</button>
  </div>`;
}
function milestones() {
  return (
    '<h1>Milestones</h1><p class="muted">Earn each badge by solving its first challenge on the path.</p>' +
    checkpoints
      .map((title) => {
        const p = problems.find((x) => x.source === title),
          locked = p.phase > unlockedThrough();
        return `<button class="card" data-${locked ? 'phase="' + p.phase + '"' : 'detail="' + p.id + '"'}><span class="purple">${icon("award", 30)}</span>
      <span><b>${title}</b><small>Phase ${pad(p.phase + 1)} · ${locked ? "Locked" : p.name}</small></span>
      ${icon(solved(p) ? "check" : locked ? "lock" : "arrow")}</button>`;
      })
      .join("")
  );
}
function render() {
  document.documentElement.classList.toggle("light", state.light);
  $("#theme").innerHTML = icon(state.light ? "moon" : "sun", 21);
  $("#heading").textContent = page === "Roadmap" ? "Road to IOI" : page;
  renderNav();
  if (page === "Milestones") {
    $("main").innerHTML = "<section>" + milestones() + "</section>";
    return;
  }
  const items = collection(),
    count = items.filter(solved).length;
  const sources = [...new Set(items.map((x) => x.source))];
  if (!sources.includes(source)) source = "";
  $("main").innerHTML = `<section>
    ${page === "Roadmap" ? hero() : ""}
    <div class="summary flex between"><h2>${page === "Roadmap" ? "Problem set" : "Bookmarks"}</h2>
      <div class="flex"><b>${count} / ${items.length} solved</b>
      ${page === "Roadmap" ? `<div class="segments">${items.map((_, i) => `<i class="${i < count ? "filled" : ""}"></i>`).join("")}</div>` : ""}</div>
    </div>
    <div class="tools flex between"><div class="switch">${["All", "Unsolved", "Solved"].map((label) => `<button class="${filter === label ? "active" : ""}" data-filter="${label}">${label}</button>`).join("")}</div>
    <select aria-label="Filter source"><option value="">All sources</option>${sources.map((s) => `<option ${s === source ? "selected" : ""}>${s}</option>`).join("")}</select></div>
    <div class="list"></div>
  </section>`;
  $("select").onchange = (e) => {
    source = e.target.value;
    renderList();
  };
  renderList();
}
function navigate(to, index = phase) {
  document.body.classList.remove("open");
  if (index > unlockedThrough()) {
    modal(
      "Phase locked",
      `<h2>${phases[index].title}</h2><p>Solve the remaining ${problems.filter((p) => p.phase < index && !solved(p)).length} problems before Phase ${pad(index + 1)} to reveal this set.</p>
      <button class="primary" data-phase="${current()}">Go to Phase ${pad(current() + 1)} ${icon("arrow")}</button>`,
    );
    return;
  }
  dialog.close();
  phase = index;
  page = to;
  filter = "All";
  source = "";
  render();
  window.scrollTo(0, 0);
  if (page === "Roadmap")
    $("#path .active")?.scrollIntoView({ block: "nearest" });
}
function modal(title, body) {
  dialog.innerHTML = `<div class="flex between"><strong class="label" id="dialogTitle">${title}</strong><button data-close aria-label="Close">${icon("close")}</button></div>${body}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function detail(p) {
  if (p.phase > unlockedThrough()) return navigate("Roadmap", p.phase);
  const info = phases[p.phase];
  modal(
    `Phase ${pad(p.phase + 1)} · Problem ${pad(p.id, 3)}`,
    `
    <div class="flex between"><h2>${escapeText(p.name)}</h2><button class="purple" data-save="${p.id}" aria-label="Bookmark this problem" aria-pressed="${state.saved.includes(p.id)}">${icon("bookmark", 20, state.saved.includes(p.id))}</button></div><span class="purple">${p.source} · ${info.title}</span>
    <p>${escapeText(p.brief)}</p>
    <strong>Topics</strong><p>${escapeText(p.topics || info.topic)}</p>
    <strong>C++17 syntax</strong> <small>· example fragment</small><code>${escapeText(p.code)}</code>
    <label>My notes <small>· saved automatically</small><textarea maxlength="3000" placeholder="Approach, edge cases, complexity…" rows="3"></textarea></label>
    <div class="flex between"><button data-solve="${p.id}">${icon("check")} ${solved(p) ? "Mark unsolved" : "Mark solved"}</button>
    <a class="primary" target="_blank" rel="noopener noreferrer" href="${p.url}">Open problem ${icon("external", 16)}</a></div>`,
  );
  $("textarea").value = state.notes[p.id] || "";
  $("textarea").oninput = (e) => {
    if (e.target.value) state.notes[p.id] = e.target.value;
    else delete state.notes[p.id];
    persist();
    if (account) return;
    $("dialog label small").textContent = storageError
      ? "· session only, export a backup"
      : "· saved automatically";
  };
}
function toggle(field, id) {
  const list = state[field];
  if (list.includes(id)) list.splice(list.indexOf(id), 1);
  else list.push(id);
  persist();
}
function mark(p) {
  const before = current();
  toggle("solved", p.id);
  dialog.close();
  phase = Math.min(phase, unlockedThrough());
  render();
  if (state.solved.length === 500) {
    modal(
      "Summit reached",
      '<h2>500 problems solved!</h2><p>You completed the path through Rice Hub, IOI 2011. Save a copy of your progress and notes.</p><button class="primary" data-export>Export progress</button>',
    );
  } else if (!account?.admin && current() > before) {
    modal(
      "Phase complete",
      `<h2>${phases[current()].title} unlocked</h2><p>You’ve solved all ten problems in Phase ${pad(before + 1)}.</p><button class="primary" data-phase="${current()}">Start Phase ${pad(current() + 1)} ${icon("arrow")}</button>`,
    );
  } else if (!account?.admin && current() < before)
    toast("Later phases locked again. Saved work is preserved.");
  else if (
    solved(p) &&
    problems.find((x) => x.source === p.source) === p &&
    checkpoints.includes(p.source)
  )
    toast(p.source + " milestone earned!");
}
function results() {
  const q = $("dialog input").value.toLowerCase().trim();
  const unlocked = unlockedThrough();
  const matches = problems.filter(
    (p) =>
      p.phase <= unlocked &&
      [p.name, p.source, pad(p.id, 3), phases[p.phase].title, p.topics || ""]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  $("#results").innerHTML =
    matches.map(row).join("") || "<p>No matching unlocked problems.</p>";
}
function search() {
  modal(
    "Search unlocked problems",
    '<input placeholder="Title, number, topic or source" aria-label="Search unlocked problems"><div id="results"></div>',
  );
  $("dialog input").oninput = results;
  $("dialog input").focus();
  results();
}
function exportProgress() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
  );
  a.download = "ascent-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
$("#backup").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    if (file.size > 10000000) throw Error();
    const imported = parseState(await file.text());
    modal(
      "Restore backup",
      `<h2>Replace ${account ? "synced" : "local"} progress?</h2><p>This backup contains ${imported.solved.length} solves, ${imported.saved.length} bookmarks and ${Object.keys(imported.notes).length} notes. It will replace the current data.</p><button class="primary" id="restore">Replace progress</button>`,
    );
    $("#restore").onclick = () => {
      state = imported;
      persist();
      navigate("Roadmap", current());
    };
  } catch {
    modal(
      "Import failed",
      "<p>Choose a valid Ascent JSON backup under 10 MB. Your existing progress is unchanged.</p>",
    );
  }
};
$("#settings").innerHTML = icon("settings", 21);
$("#settings").onclick = () => {
  modal(
    "Progress settings",
    `<h2>Progress and backups</h2>
  <p>Solves are self-reported. ${account ? "Your solves, notes and bookmarks sync across signed-in devices. Restoring a backup will also change your account." : "Guest data stays on this browser. Sign in to sync across devices."}</p>
  <p>${account?.admin ? "Admin access opens every phase without marking any problems solved." : "All ten solves unlock the next phase. Unchecking an earlier solve hides later phases until you finish it again."}</p>
  <div id="migration"></div><div class="flex"><button class="primary" data-export>Export progress</button><button data-import>Import backup</button></div>`,
  );
  showMigration();
};
$("#menu").innerHTML = icon("menu");
$("#menu").onclick = () => document.body.classList.add("open");
$("#shade").onclick = () => document.body.classList.remove("open");
$("#search").innerHTML =
  icon("search", 17) + "<span>Search problems</span><kbd>⌘ K</kbd>";
$("#search").onclick = search;
$("#theme").onclick = () => {
  state.light = !state.light;
  persist();
  render();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("open");
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!dialog.open) search();
  }
});
dialog.onclose = () => {
  if (!dialog.open && $("textarea") && $(".list")) renderList();
};
document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if ("close" in d) dialog.close();
  if (d.page) navigate(d.page, d.page === "Roadmap" ? current() : phase);
  if (d.phase) navigate("Roadmap", +d.phase);
  if (d.detail) detail(problems[d.detail - 1]);
  if (d.filter) {
    filter = d.filter;
    render();
  }
  if (d.solve && problems[d.solve - 1].phase <= unlockedThrough())
    mark(problems[d.solve - 1]);
  if (d.save) {
    toggle("saved", +d.save);
    render();
    if ($("#results") && dialog.open) results();
    if (dialog.open && $("textarea")) {
      const saved = state.saved.includes(+d.save);
      button.innerHTML = icon("bookmark", 20, saved);
      button.setAttribute("aria-pressed", String(saved));
    }
  }
  if ("export" in d) exportProgress();
  if ("import" in d) $("#backup").click();
});
render();
$("#path .active")?.scrollIntoView({ block: "nearest" });
