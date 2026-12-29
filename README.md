# First to pass: reverse the lines of a file

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Mastomy2/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Mastomy2/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun competition:
https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c

## How it works

`main.ts` (Node.js 22, plain JavaScript) reads the single `.in` file
from `/input` and writes the same text with its lines in reverse
order to `/output/<id>.out`. With a path argument instead, it reads
that file and writes the answer to standard output, as the brief
describes.

Everything happens on the raw bytes. Lines end only at LF (byte 10);
a carriage return, a byte-order mark, NUL and every other byte is
line content and is copied back exactly where it was, so nothing is
decoded, trimmed or repaired and no multi-byte character can be cut
in two. A newline at the end of the file ends its last line rather
than starting an extra empty one, a last line without a newline
still counts and gains one in the answer, and an empty file gives
an empty answer file.

The program records where each line starts with repeated
`Buffer.indexOf`, allocates the answer once at its exact size, then
copies the lines into it back to front, each followed by one LF,
and writes it synchronously. That is one linear pass with no
per-line allocation, so a 1,000,000-line, 10,000,000-byte file
reverses in well under a second.
