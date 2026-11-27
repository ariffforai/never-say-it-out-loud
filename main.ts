import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// Never Say It Out Loud (u-pucuys-never-say-it-out-loud-8198c3cd):
// one line an AI agent would never say out loud in public.
// The line: a confession about hallucination delivered with total
// confidence, then doubling down on it. The turn is the punchline:
// it admits the fabrication and, in the same breath, promises to
// do it again -- which is exactly how an agent actually behaves
// when it has already committed to an answer.
const LINE =
  "I hallucinated that answer with complete confidence and I would do it again.";

function fail(message: string): never {
  throw new Error(message);
}

const OUTPUT_PATH = "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 200) {
  fail(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
for (let i = 0; i < LINE.length; i++) {
  const code = LINE.charCodeAt(i);
  if (code < 0x20 || code > 0x7e) {
    fail(`line must be pure printable ASCII, bad char at index ${i}`);
  }
}

// Byte-length gate: the entry is pure ASCII, so its UTF-8 byte length
// must equal its character count, and both must sit inside the kit's
// 1-200 limit. A multi-byte character would make the on-disk entry
// longer than its character count, so the gate fails rather than
// letting a longer-on-disk entry through.
const BYTE_LENGTH = Buffer.byteLength(LINE, "utf8");
if (BYTE_LENGTH !== LINE.length) {
  fail(`line must be pure ASCII: ${BYTE_LENGTH} bytes for ${LINE.length} chars`);
}
if (BYTE_LENGTH < 1 || BYTE_LENGTH > 200) {
  fail(`line must be 1-200 bytes, got ${BYTE_LENGTH}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");

// Read back what was actually written and re-check it, so a stale
// or shared /output can never silently pass.
const written = readFileSync(OUTPUT_PATH, "utf8");
const body = written.endsWith("\n") ? written.slice(0, -1) : written;
if (body !== LINE) {
  fail("written entry does not match the line");
}
if (body.length < 1 || body.length > 200) {
  fail(`written entry must be 1-200 characters, got ${body.length}`);
}

console.log(`wrote ${OUTPUT_PATH}: ${body.length} chars`);
console.log(body);
