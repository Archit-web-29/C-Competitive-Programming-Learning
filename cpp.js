"use strict";

function cppProgram(lesson) {
  return [
    ...lesson.headers.map((h) => `#include <${h}>`),
    "using namespace std;",
    "",
    "int main() {",
    ...lesson.lines.map(([code]) => "    " + code),
    "    return 0;",
    "}",
  ].join("\n");
}

function cppLink(index) {
  const first = cppLessons[cppPaths[index][0]];
  return `<button class="cppLink" data-cpp="${index}" aria-haspopup="dialog">
    ${icon("book", 18)} Learn C++ syntax <span>${escapeText(first.title)}</span>${icon("next", 16)}</button>`;
}

function openCpp(index) {
  if (!cppPaths[index] || index > unlockedThrough()) return;
  const guide = document.createElement("dialog");
  guide.id = "cppGuide";
  guide.setAttribute("aria-labelledby", "cppTitle");
  document.body.append(guide);
  guide.onclose = () => guide.remove();
  const path = cppPaths[index];
  const answers = new Map();
  let position = 0;
  function show(i) {
    position = i;
    const key = path[i],
      lesson = cppLessons[key];
    const { lines, answer, other, input } = lesson;
    const choices = Math.random() < 0.5 ? [answer, other] : [other, answer];
    guide.innerHTML = `
      <div class="flex between"><span class="label">C++17 &nbsp; / &nbsp; Phase ${pad(index + 1)}</span>
        <button aria-label="Close syntax guide" id="cppClose">${icon("close", 18)}</button></div>
      <div class="cppTabs">${path.map((id, j) => `<button data-lesson="${j}" aria-pressed="${j === i}">${id.startsWith(index + 1 + ".") ? j + 1 + ". " : "Review · "}${escapeText(cppLessons[id].title)}</button>`).join("")}</div>
      <h2 id="cppTitle" tabindex="-1">${escapeText(lesson.title)}</h2>
      <p>${escapeText(lesson.goal)}</p>
      ${input ? `<div class="cppInput">Sample input <b>${escapeText(input)}</b></div>` : ""}
      <div class="cppLines" role="group" aria-label="Select a line for an explanation">${lines.map(([code], j) => `<button data-line="${j}" aria-label="Line ${j + 1}" aria-describedby="cppCode${j}"><span>${j + 1}</span><span id="cppCode${j}">${escapeText(code)}</span></button>`).join("")}</div>
      <div class="cppTrace">
        <div class="flex between"><strong id="cppStep"></strong>
        <div><button id="cppBack" aria-label="Previous line">${icon("prev", 16)}</button>
        <button id="cppForward" aria-label="Next line">${icon("next", 16)}</button></div></div>
        <div id="cppNote" aria-live="polite"></div>
      </div>
      <details><summary>Full program &amp; setup</summary>
        <code>${escapeText(cppProgram(lesson))}</code>
        <button id="cppCopy">Copy C++17</button>
        <p>#include brings in tools from the standard library. Here, using namespace std lets you write cout instead of std::cout.</p>
        <p>Execution starts inside main. Braces group its statements. A semicolon ends each simple statement. Returning 0 signals success.</p>
        <p>Use a C++17 compiler to run this example.${input ? " Enter the sample input when the program waits for numbers." : ""}</p>
      </details>
      <div class="cppQuiz"><strong>What does it print?</strong>
      ${choices.map((value, j) => `<button data-choice="${j}">${escapeText(value)}</button>`).join("")}</div>
      <div id="cppResult" role="status"></div>
      <div class="flex between cppActions"><span>${i + 1} of ${path.length}</span>
      <button class="primary" id="cppNext">${i + 1 === path.length ? "Back to practice" : path[i + 1].startsWith(index + 1 + ".") ? "Next lesson" : "Review a prerequisite"} ${icon("next", 16)}</button></div>`;
    const get = (selector) => guide.querySelector(selector);
    function explain(j) {
      guide
        .querySelectorAll("[data-line]")
        .forEach((btn, k) => btn.setAttribute("aria-pressed", k === j));
      get("#cppStep").textContent = "Line " + (j + 1) + " of " + lines.length;
      get("#cppNote").textContent = lines[j][1];
      get("#cppBack").disabled = j === 0;
      get("#cppForward").disabled = j === lines.length - 1;
      get("#cppBack").onclick = () => explain(j - 1);
      get("#cppForward").onclick = () => explain(j + 1);
    }
    function check(value) {
      answers.set(key, value);
      const correct = value === answer;
      guide.querySelectorAll("[data-choice]").forEach((btn, j) => {
        btn.setAttribute("aria-pressed", choices[j] === value);
        btn.classList.toggle("miss", !correct && choices[j] === value);
      });
      get("#cppResult").textContent =
        (correct ? "Correct. " : "Try again. ") + lesson.why;
    }
    guide
      .querySelectorAll("[data-line]")
      .forEach((b, j) => (b.onclick = () => explain(j)));
    guide
      .querySelectorAll("[data-choice]")
      .forEach((b, j) => (b.onclick = () => check(choices[j])));
    guide
      .querySelectorAll("[data-lesson]")
      .forEach((b, j) => (b.onclick = () => show(j)));
    get("#cppClose").onclick = () => guide.close();
    get("#cppNext").onclick = () =>
      i + 1 === path.length ? guide.close() : show(i + 1);
    const copy = get("#cppCopy");
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(cppProgram(lesson));
        copy.textContent = "Copied";
      } catch {
        copy.textContent = "Select the program above to copy it manually";
      }
    };
    explain(0);
    if (answers.has(key)) check(answers.get(key));
    if (!guide.open) guide.showModal();
    get("#cppTitle").focus({ preventScroll: true });
    guide.scrollTop = 0;
  }
  show(0);
}
document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-cpp]");
  if (opener) openCpp(Number(opener.dataset.cpp));
});
