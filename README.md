# reverse-lines-byte-exact

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/groothuismaikel-king/reverse-lines-byte-exact/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/groothuismaikel-king/reverse-lines-byte-exact/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the lines of a file byte for byte. Only the LF byte ends a
line; CR, BOM, NUL and multibyte UTF-8 stay inside their line
untouched because the program works on raw bytes, never decoded
text. A trailing LF ends the last line instead of adding an empty
one, and a last line without an LF gains one. One pass collects
line starts, one preallocated buffer receives the lines in reverse:
a 10,000,000-byte, 1,000,000-line file finishes in well under a
second.

## Run it

```sh
node main.ts
```

Reads the single `.in` file in `/input` (or `$MAKEFUN_INPUT_DIR`)
and writes the reversed file to `/output` (or `$MAKEFUN_OUTPUT_DIR`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=dfj529tr&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
