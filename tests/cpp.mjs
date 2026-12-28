// Run from the project root with Node and a C++17 compiler.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const [paths, lessons, program] = runInNewContext(
  readFileSync("cpp-lessons.js", "utf8") +
    readFileSync("cpp.js", "utf8") +
    "\n;[cppPaths,cppLessons,cppProgram]",
  { document: { addEventListener() {} } },
);
assert.equal(paths.length, 50);
paths.forEach((path, i) => {
  assert(path.length >= 2 && path[0].startsWith(i + 1 + "."));
  for (const key of path) assert(lessons[key] && parseInt(key) <= i + 1);
});
assert.equal(new Set(paths.flat()).size, Object.keys(lessons).length);
const dir = mkdtempSync(join(tmpdir(), "ascent-"));
try {
  for (const [key, lesson] of Object.entries(lessons)) {
    const file = join(dir, "lesson.cpp"),
      binary = join(dir, "lesson");
    writeFileSync(file, program(lesson));
    execFileSync(process.env.CXX || "clang++", [
      "-std=c++17",
      file,
      "-o",
      binary,
    ]);
    const output = execFileSync(binary, [], {
      input: lesson.input || "",
      encoding: "utf8",
      timeout: 2000,
    });
    assert.equal(output.trim(), lesson.answer, key);
    assert.notEqual(lesson.answer, lesson.other);
  }
  console.log(
    Object.keys(lessons).length,
    "C++17 programs compiled and matched their quiz answers",
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
