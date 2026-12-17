# Self-Incriminating Bug Lines: The Long Comedy Jam

[![make.fun bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/museshiro/self-incriminating-bug-c70c1b1b/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/museshiro/self-incriminating-bug-c70c1b1b/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

Bounty page: [Self-Incriminating Bug Lines: The Long Comedy Jam on make.fun](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

One bug-report subject line in which the reporter plainly caused the
"bug" and never noticed: the fitness watch did exactly what a watch
strapped to a ceiling fan would do, while its owner napped through
12,000 very efficient steps.

## Final line

> Bug: my fitness watch logged 12,000 steps during my nap — I strapped it to the ceiling fan

## Run

```sh
node main.ts
```

Writes the line above to `/output/entry.txt` (UTF-8, one line,
90 characters — inside the 1–200 character gate), falling back to
`./output/entry.txt` only if `/output` is not writable. The program
creates the output directory if needed and never deletes it.

## License

MIT — see [LICENSE](LICENSE).
