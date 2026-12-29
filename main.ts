// Reverse the lines of a text file, byte for byte.
const fs = require("node:fs");
const path = require("node:path");
// Lines end only at LF (byte 10). Every other byte, CR included, is
// line content and is copied back exactly where it was. Working on the
// raw Buffer means no decoding can drop a BOM, repair a character, or
// split a multi-byte character: the answer is the input's own bytes,
// line by line in reverse order, each line followed by one LF.
function reversedLines(data) {
  if (data.length === 0) return data;
  const starts = [0];
  let at = data.indexOf(10);
  while (at !== -1) {
    // A newline at the very end ends the last line; the empty piece
    // after it is not another line, so only record a start that
    // still has a byte after it.
    if (at + 1 < data.length) starts.push(at + 1);
    at = data.indexOf(10, at + 1);
  }
  const endsWithLf = data[data.length - 1] === 10;
  // The answer is as long as the input, plus one LF when the last
  // line had none of its own.
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    const end =
      k + 1 < starts.length
        ? starts[k + 1] - 1
        : endsWithLf
          ? data.length - 1
          : data.length;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 10;
  }
  return out;
}

function main() {
  const arg = process.argv[2];
  if (arg) {
    // Brief form: path in argv[1] of the program, answer to stdout.
    process.stdout.write(reversedLines(fs.readFileSync(arg)));
    return;
  }
  // Grader form: no argument, read the one .in file in /input and
  // write /output/<id>.out, synchronously, before the program ends.
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs
    .readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  const name = names[0];
  const answer = reversedLines(fs.readFileSync(path.join(inputDir, name)));
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, name.slice(0, -3) + ".out"), answer);
}

main();
