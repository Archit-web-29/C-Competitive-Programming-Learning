"use strict";
// Practice snippets show the selected phase's idiom. Platform availability is separate.
const languages = [
  "C++",
  "Python",
  "Java",
  "Rust",
  "C",
  "C#",
  "JavaScript",
  "Kotlin",
];
const idioms = [
  [
    "long long sum = a + b;",
    "sum_ab = a + b",
    "long sum = (long) a + b;",
    "let sum: i64 = a + b;",
    "long long sum = (long long)a + b;",
    "long sum = (long)a + b;",
    "const sum = a + b;",
    "val sum = a.toLong() + b",
  ],
  [
    "for (int i=0;i<n;++i) {}",
    "for i in range(n):\n    pass",
    "for (int i=0; i<n; i++) {}",
    "for i in 0..n {}",
    "for (int i=0;i<n;i++) {}",
    "for (int i=0; i<n; i++) {}",
    "for (let i=0; i<n; i++) {}",
    "repeat(n) { i -> println(i) }",
  ],
  [
    "for (char c : s) {}",
    "for c in s:\n    print(c)",
    "for (char c : s.toCharArray()) {}",
    "for c in s.chars() {}",
    "for (int i=0; s[i]; ++i) {}",
    "foreach (char c in s) {}",
    "for (const c of s) {}",
    "for (c in s) println(c)",
  ],
  [
    "++freq[x];",
    "freq = [0] * (n+1)\nfreq[x] += 1",
    "int[] freq = new int[n+1];\nfreq[x]++;",
    "let mut freq = vec![0; n+1];\nfreq[x] += 1;",
    "int freq[26] = {0};\nfreq[x]++;",
    "int[] freq = new int[n+1];\nfreq[x]++;",
    "const freq = Array(n+1).fill(0);\nfreq[x]++;",
    "val freq = IntArray(n+1)\nfreq[x]++",
  ],
  [
    "if (x > y) swap(x,y);",
    "if x > y:\n    x, y = y, x",
    "if (x > y) { int t=x; x=y; y=t; }",
    "if x > y { std::mem::swap(&mut x,&mut y); }",
    "if (x > y) { int t=x; x=y; y=t; }",
    "if (x > y) (x,y) = (y,x);",
    "if (x > y) [x,y] = [y,x];",
    "if (x > y) { val t=x; x=y; y=t }",
  ],
  [
    "sort(a.begin(),a.end());",
    "a.sort()",
    "java.util.Arrays.sort(a);",
    "a.sort_unstable();",
    "int cmp(const void *a, const void *b) {\n  int x=*(const int*)a, y=*(const int*)b;\n  return (x>y)-(x<y);\n}\n// In main: qsort(a,n,sizeof *a,cmp);",
    "Array.Sort(a);",
    "a.sort((x,y) => x-y);",
    "a.sort()",
  ],
  [
    "for (auto event : events) {}",
    "for event in events:\n    print(event)",
    "for (int event : events) {}",
    "for event in &events {}",
    "for (int i=0;i<n;i++) { int event=events[i]; }",
    "foreach (int step in events) {}",
    "for (const step of events) {}",
    "for (step in events) println(step)",
  ],
  [
    "map<int,int> counts;",
    "from collections import Counter\ncounts = Counter(a)",
    "var counts = new java.util.HashMap<Integer,Integer>();\ncounts.merge(x,1,Integer::sum);",
    "let mut counts = std::collections::HashMap::new();\n*counts.entry(x).or_insert(0) += 1;",
    "int counts[256] = {0};\ncounts[(unsigned char)c]++;",
    "var counts = new Dictionary<int,int>();\ncounts[x] = counts.GetValueOrDefault(x) + 1;",
    "const counts = new Map();\ncounts.set(x,(counts.get(x) ?? 0)+1);",
    "val counts = a.groupingBy { it }.eachCount()",
  ],
  [
    "for (int i=0;i<n;++i) {}",
    "from itertools import combinations\nfor pair in combinations(a, 2):\n    print(pair)",
    "for(int i=0;i<n;i++)\n  for(int j=i+1;j<n;j++) {}",
    "for i in 0..n { for j in i+1..n {} }",
    "for(int i=0;i<n;i++)\n  for(int j=i+1;j<n;j++) {}",
    "for(int i=0;i<n;i++)\n  for(int j=i+1;j<n;j++) {}",
    "for(let i=0;i<n;i++)\n  for(let j=i+1;j<n;j++) {}",
    "for (i in 0 until n)\n  for (j in i+1 until n) println(i to j)",
  ],
  [
    "long long x = 1LL*a*b;",
    "product = a * b",
    "long product = (long) a * b;",
    "let product = i64::from(a) * i64::from(b);",
    "long long product = (long long)a*b;",
    "long product = (long)a*b;",
    "const product = BigInt(a) * BigInt(b);",
    "val product = a.toLong() * b",
  ],
];
const fieldNotes = [
  "Read the inputs, check the conditions, and print your first answers.",
  "Follow the counters through a sequence of changes.",
  "Compare words and find the longest run of matching characters.",
  "Use positions and counts to keep track of what you’ve seen.",
  "Turn the rules into a sequence of small, testable steps.",
  "Sort the data and look for patterns in neighboring values.",
  "Take on your first USACO Bronze problems, one move at a time.",
  "Use counts and inverse mappings to reconstruct events.",
  "Explore every candidate and decide which ones qualify.",
  "Find the pattern in small cases and prove it holds.",
];
function practiceSupport(source, index) {
  if (source === "ZCO")
    return "Archive problem. Practice locally in any of the eight languages.";
  if (source.startsWith("USACO"))
    return index <= 2 || index === 4
      ? "USACO supports this language. Check the file names in older statements."
      : "Practice locally. For USACO submissions, choose C++, C, Python or Java.";
  if (source === "CSES") {
    if ([5, 7].includes(index))
      return "Practice locally. CSES does not list C# or Kotlin in its compiler guide.";
    return (
      "Listed by CSES" +
      (index === 6 ? " as Node.js" : "") +
      ". Check the task’s submit menu for availability."
    );
  }
  return (
    "Available on " +
    source +
    ". Check the submission menu for compiler versions."
  );
}
function studyTools(p) {
  const e = editorials[p.id];
  return `<div class="syntax"><div class="flex between"><strong id="snippetTitle">C++17 syntax</strong>
 ${p.id <= 100 ? `<label class="lang">Language <select id="language" aria-label="Practice language">${languages.map((name, i) => '<option value="' + i + '">' + name + "</option>").join("")}</select></label>` : ""}</div>
 <code id="exampleCode">${escapeText(p.code)}</code><small id="support"></small></div>
 ${
   e
     ? `<details id="editorial"><summary>${icon("book", 18)} Editorial <span>Show approach</span></summary>
 <div class="lesson"><h3>${escapeText(e.title)}</h3><p>${escapeText(e.body)}</p>
 <h4>Worked example</h4><p>${escapeText(e.example)}</p>
 <div class="cost"><b>Time</b> O(${e.time}) <b>Space</b> O(${e.space})</div></div></details>`
     : ""
 }`;
}
function setupStudy(p) {
  const select = $("#language");
  if (!select) return;
  try {
    const index = Number(localStorage.getItem("ascent.language"));
    if (languages[index]) select.value = String(index);
  } catch {}
  function update() {
    const i = Number(select.value);
    $("#snippetTitle").textContent =
      i === 0 ? "C++17 syntax" : languages[i] + " · phase example";
    $("#exampleCode").textContent = i === 0 ? p.code : idioms[p.phase][i];
    $("#support").textContent = practiceSupport(p.source, i);
  }
  select.onchange = () => {
    update();
    try {
      localStorage.setItem("ascent.language", select.value);
    } catch {}
  };
  update();
  const details = $("#editorial");
  if (details)
    details.ontoggle = () =>
      (details.querySelector("summary span").textContent = details.open
        ? "Hide approach"
        : "Show approach");
}
