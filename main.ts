import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reverse the lines of a file byte for byte. Only the LF byte (0x0A) ends a
// line; every other byte (CR, BOM, NUL, multibyte UTF-8) stays inside its
// line untouched, so the whole job is done on raw bytes, never decoded text.
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((f) => f.endsWith(".in"));
if (!name) throw new Error("no input file");
const data = readFileSync(join(inputDir, name));

// Line starts: 0, and one past every LF that is not the file's last byte.
// A trailing LF ends the last line; it does not start an extra empty one.
// An empty file has no lines at all.
const starts: number[] = [];
if (data.length > 0) {
  starts.push(0);
  let i = data.indexOf(0x0a);
  while (i !== -1) {
    if (i + 1 < data.length) starts.push(i + 1);
    i = data.indexOf(0x0a, i + 1);
  }
}

// Answer length: the input, plus one LF when the last line has none.
const outLen =
  data.length === 0 ? 0 : data.length + (data[data.length - 1] === 0x0a ? 0 : 1);
const out = Buffer.alloc(outLen);
let pos = 0;
for (let k = starts.length - 1; k >= 0; k--) {
  const start = starts[k];
  // Content of line k ends at its LF: the byte before the next line's
  // start, or the file's last byte when that is an LF, else end of file.
  const end =
    k + 1 < starts.length
      ? starts[k + 1] - 1
      : data[data.length - 1] === 0x0a
        ? data.length - 1
        : data.length;
  data.copy(out, pos, start, end);
  pos += end - start;
  out[pos++] = 0x0a;
}
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), out);
