"use strict";
const api = "https://ascent-ioi-sync-archit.vercel.app/api/account";
const sessionKey = "ascent.session.v2";
const fields = ["solved", "saved", "notes"];
const dataOf = ({ solved, saved, notes }) => ({ solved, saved, notes });
const hasData = (p) =>
  p && (p.solved.length || p.saved.length || Object.keys(p.notes).length);
function localState(name) {
  try {
    return parseState(localStorage.getItem(name));
  } catch {
    return null;
  }
}
function changesFrom(before, after) {
  const changes = [];
  for (const field of fields) {
    const notes = field === "notes";
    const previous = notes ? before.notes : new Set(before[field]);
    const next = notes ? after.notes : new Set(after[field]);
    for (let id = 1; id <= 500; id++) {
      const a = notes ? previous[id] || "" : previous.has(id);
      const b = notes ? next[id] || "" : next.has(id);
      if (a !== b) changes.push([field, id, b]);
    }
  }
  return changes;
}
function applyChanges(base, changes) {
  const copy = structuredClone(base);
  for (const [field, id, value] of changes) {
    if (field === "notes") {
      if (value) copy.notes[id] = value;
      else delete copy.notes[id];
    } else {
      const ids = new Set(copy[field]);
      if (value) ids.add(id);
      else ids.delete(id);
      copy[field] = [...ids];
    }
  }
  return copy;
}
async function request(data, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const r = await fetch(api, {
    method: "POST",
    headers,
    credentials: "omit",
    cache: "no-store",
    redirect: "error",
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(20000),
  });
  const body = await r.json();
  if (!r.ok && !(r.status === 409 && body.progress)) {
    const error = new Error(body.error || "Unable to sync.");
    error.status = r.status;
    throw error;
  }
  return { ...body, conflict: r.status === 409 };
}
function statusLabel(message = "", retry = false) {
  const el = $("#syncStatus");
  el.hidden = !message;
  el.textContent = message;
  if (retry) {
    const button = document.createElement("button");
    button.textContent = "Retry";
    button.onclick = () => sync();
    el.append(button);
  }
  if (dialog.open && $("textarea") && account)
    $("dialog label small").textContent = message || "· synced";
  $("#account").textContent = account
    ? account.pending
      ? "Saving…"
      : "Account"
    : "Sign in";
}
function cacheSession() {
  try {
    const { user, token, base, revision } = account;
    sessionStorage.setItem(
      sessionKey,
      JSON.stringify({ user, token, base, revision, state }),
    );
  } catch {
    statusLabel(
      "Session storage unavailable. Keep this tab open until synced.",
    );
  }
}
function queueSync() {
  account.pending = true;
  cacheSession();
  statusLabel("Saving…");
  clearTimeout(account.timer);
  account.timer = setTimeout(sync, 600);
}
function acceptRemote(progress) {
  return dataOf(
    parseState(JSON.stringify({ ...progress, light: state.light, version: 1 })),
  );
}
async function sync() {
  const a = account;
  if (!a || a.busy || a.expired) return;
  clearTimeout(a.timer);
  a.busy = true;
  const sent = structuredClone(dataOf(state));
  const changes = changesFrom(a.base, sent);
  try {
    const result = await request(
      { user: a.user, action: "sync", revision: a.revision, changes },
      a.token,
    );
    if (a !== account) return;
    if (result.progress) {
      const remote = acceptRemote(result.progress);
      // Edits made during the request must survive a successful save. A stale
      // revision means nothing was written, so replay all outstanding changes.
      const stale = result.conflict;
      const accepted = changes.length && !stale;
      const edits = changesFrom(accepted ? sent : a.base, state);
      const merged = applyChanges(remote, edits);
      if (changesFrom(state, merged).length) {
        state = { ...state, ...merged };
        if (dialog.open && $("textarea")) {
          const id = $("dialog [data-solve]").dataset.solve;
          const saved = state.saved.includes(+id);
          $("dialog [data-save]").setAttribute("aria-pressed", String(saved));
          $("dialog [data-save]").innerHTML = icon("bookmark", 20, saved);
          const note = state.notes[id] || "";
          if ($("textarea").value !== note) $("textarea").value = note;
          if (problems[id - 1].phase > current()) dialog.close();
          else
            $("dialog [data-solve]").innerHTML =
              icon("check") +
              (state.solved.includes(+id) ? " Mark unsolved" : " Mark solved");
        }
        phase = Math.min(phase, current());
        render();
        if (dialog.open && $("#results")) results();
      }
      a.base = remote;
      a.revision = result.revision;
    }
    a.pending = changesFrom(a.base, state).length > 0;
    cacheSession();
    if (a.pending) queueSync();
    else statusLabel();
  } catch (error) {
    if (a !== account) return;
    a.expired = error.status === 401;
    statusLabel(
      a.expired
        ? "Session expired. Export pending work and sign in again."
        : error.status === 413
          ? error.message
          : "Sync paused. Changes remain in this tab.",
      !a.expired,
    );
  } finally {
    a.busy = false;
  }
}
function showMigration() {
  const dest = $("#migration");
  if (!dest) return;
  const old = localState(legacyKey);
  const guest = account ? localState(key) : null;
  const choices = [
    [old, "Previous version"],
    [guest, "Guest progress"],
  ];
  for (const [data, label] of choices) {
    if (!hasData(data)) continue;
    const button = document.createElement("button");
    button.textContent =
      label +
      " · Import " +
      data.solved.length +
      " solves, " +
      data.saved.length +
      " bookmarks and " +
      Object.keys(data.notes).length +
      " notes";
    button.onclick = () => {
      state.solved = [...new Set([...state.solved, ...data.solved])];
      state.saved = [...new Set([...state.saved, ...data.saved])];
      state.notes = { ...data.notes, ...state.notes };
      persist();
      navigate("Roadmap", current());
      toast("Progress merged. Existing notes kept.");
    };
    dest.append(button);
  }
  if (dest.childElementCount) {
    const p = document.createElement("p");
    p.textContent =
      "Only import your own work. The previous version included 20 default solves. Existing notes take priority.";
    dest.prepend(p);
  }
  offerPriorWork();
}
function offerPriorWork() {
  if (state.solved.length || !$("#migration")) return;
  const button = document.createElement("button");
  button.textContent = "Record previously completed phases";
  button.onclick = () => {
    modal(
      "Prior practice",
      `<h2>Which phases have you completed?</h2>
      <p>Choose the last consecutive phase you finished. This marks every problem up to that point solved.</p>
      <select id="previous" aria-label="Last completed phase">
      ${phases.map((p, i) => '<option value="' + (i + 1) + '">' + pad(i + 1) + " · " + escapeText(p.title) + "</option>").join("")}
      </select><p><button id="credit" class="primary">Mark 10 solved</button></p>`,
    );
    $("#previous").onchange = () =>
      ($("#credit").textContent =
        "Mark " + 10 * Number($("#previous").value) + " solved");
    $("#credit").onclick = () => {
      state.solved = Array.from(
        { length: Number($("#previous").value) * 10 },
        (_, i) => i + 1,
      );
      persist();
      navigate("Roadmap", current());
    };
  };
  $("#migration").append(button);
}
function accountPanel() {
  if (!account) return checkAccess();
  modal(
    "Account",
    `<h2>${escapeText(account.user)}</h2>
    <p>${account.expired ? "Session expired. Export pending work before signing out." : account.pending ? "Waiting to sync. Keep this tab open." : "Progress, bookmarks and notes sync automatically while signed in."}</p>
    <div id="migration"></div><div class="flex between"><button data-export>Export progress</button><button id="logout" class="primary">Sign out</button></div>`,
  );
  showMigration();
  $("#logout").onclick = async (e) => {
    const a = account;
    if (!a) return;
    if (a.pending && !a.expired) {
      await sync();
      if (a.pending) {
        accountPanel();
        return;
      }
    }
    e.target.disabled = true;
    try {
      if (!a.expired)
        await request({ action: "logout", user: a.user }, a.token);
    } catch (error) {
      if (error.status !== 401) {
        e.target.disabled = false;
        e.target.textContent = "Retry sign out";
        return;
      }
    }
    clearTimeout(a.timer);
    account = null;
    try {
      sessionStorage.removeItem(sessionKey);
    } catch {}
    state = localState(key) || initial();
    dialog.innerHTML = "";
    statusLabel();
    navigate("Roadmap", current());
  };
}
async function checkAccess() {
  if (location.origin !== "https://architranjan.me") {
    modal(
      "Account",
      "<h2>Sign in on the live website</h2><p>Export guest data first if you want to transfer it.</p><a class='primary' href='https://architranjan.me/C-Competitive-Programming-Learning/'>Open Ascent</a>",
    );
    return;
  }
  modal("Account", "<p id='checking'>Checking sync availability…</p>");
  const checking = $("#checking");
  try {
    const response = await request({ action: "ready" });
    if (!dialog.open || !checking.isConnected) return;
    if (response.ready) access();
    else throw Error();
  } catch {
    if (!dialog.open || !checking.isConnected) return;
    modal(
      "Account",
      "<h2>Sync is unavailable</h2><p>You can keep practicing as a guest. Your work stays in this browser until you import it into an account.</p><button id='retryAccess' class='primary'>Try again</button>",
    );
    $("#retryAccess").onclick = checkAccess;
  }
}
function access(register = false) {
  modal(
    "Ascent account",
    `<h2>${register ? "Create account" : "Sign in"}</h2>
  <p>Sync your solves, bookmarks and notes across devices. Use a unique password and save it in your password manager. There is no email recovery.</p>
  <form id="access" method="dialog">
  <label>Username<input required autocomplete="username" name="username" pattern="[a-zA-Z0-9_]{3,32}" maxlength="32" placeholder="3–32 letters, digits or underscores"></label>
  <label>Password<input required type="password" autocomplete="${register ? "new" : "current"}-password" name="password" minlength="12" maxlength="128" placeholder="At least 12 characters"></label>
  ${register ? '<label>Confirm password<input type="password" name="repeat" autocomplete="new-password" required></label>' : ""}
  <p role="alert"></p><button class="primary">${register ? "Create account" : "Sign in"}</button></form>
  <button id="switchMode" class="purple">${register ? "Already registered? Sign in" : "Create a free account"}</button>`,
  );
  $("#switchMode").onclick = () => access(!register);
  const form = $("#access");
  form.onsubmit = async (e) => {
    e.preventDefault();
    const user = form.elements.username.value.toLowerCase();
    const password = form.elements.password.value;
    const message = form.querySelector("[role=alert]");
    if (register && password !== form.elements.repeat.value) {
      message.textContent = "Passwords do not match.";
      return;
    }
    form.querySelector("button").disabled = true;
    message.textContent = register ? "Creating account…" : "Signing in…";
    try {
      const result = await request({
        action: register ? "register" : "login",
        user,
        password,
      });
      if (!dialog.open || !form.isConnected) return;
      const base = acceptRemote(result.progress);
      account = { user, token: result.token, revision: result.revision, base };
      state = { ...initial(), light: state.light, ...structuredClone(base) };
      form.reset();
      cacheSession();
      statusLabel();
      navigate("Roadmap", current());
      if (hasData(localState(key)) || hasData(localState(legacyKey)))
        accountPanel();
      else toast("Signed in as " + user);
    } catch (error) {
      message.textContent = error.status
        ? error.message
        : "Unable to connect. Check your connection and retry.";
      form.querySelector("button").disabled = false;
    }
  };
}
$("#account").onclick = accountPanel;
try {
  const cached = JSON.parse(sessionStorage.getItem(sessionKey));
  if (
    cached &&
    /^[a-z0-9_]{3,32}$/.test(cached.user) &&
    /^[a-f0-9]{64}$/.test(cached.token)
  ) {
    const base = acceptRemote(cached.base);
    state = parseState(JSON.stringify(cached.state));
    account = {
      user: cached.user,
      token: cached.token,
      revision: cached.revision,
      base,
      pending: changesFrom(base, state).length > 0,
    };
    navigate("Roadmap", current());
    statusLabel("Checking for updates…");
    sync();
  }
} catch {
  statusLabel("Unable to resume your session. Sign in again.");
}
if (!account && hasData(localState(legacyKey)) && !localState(key)) {
  statusLabel(
    "Previous progress available. Import it in settings or after signing in.",
  );
}
window.addEventListener("online", sync);
window.addEventListener("focus", sync);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden || account?.pending) sync();
});
setInterval(() => {
  if (!document.hidden) sync();
}, 30000);
window.addEventListener("beforeunload", (event) => {
  if (account?.pending) {
    event.preventDefault();
    event.returnValue = true;
  }
});
