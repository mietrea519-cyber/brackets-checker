# Brackets Checker

![Competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)
![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mietrea519-cyber/brackets-checker/rank.svg)
![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mietrea519-cyber/brackets-checker/reward.svg)

Entry for the [First to pass: balanced brackets checker](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) bounty on [make.fun](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc).

For each line of the input file, `main.ts` writes `true` when the line's
brackets `()`, `[]` and `{}` are balanced and properly nested, and
`false` otherwise. Only those six characters count; every other
character is ignored, and a line ends only at an LF. A line with no
bracket, including an empty line, is balanced.

The scan runs on raw bytes with one reused stack of the closers still
owed, so deep nests cost no call stack and no decoding can invent or
hide a bracket. It reads the single `.in` file from
`MAKEFUN_INPUT_DIR` (falling back to `/input`) and writes the matching
`.out` file to `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

## License

0BSD — see [LICENSE](LICENSE).
