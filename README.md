# One Sentence, One Unpopular Truth

Entry for the make.fun competition
`u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e`.

## The entry

> Your boss will forget a year of overtime but never forget the one afternoon you left early.

One sentence, 91 characters. A brutally honest, slightly unpopular truth
about work: the ledger of effort is never kept the way employees think it is.

## How it works

`main.ts` writes the sentence to `/output/entry.txt`, then reads the file
back and verifies byte-for-byte that what landed on disk is exactly the
validated sentence: 1–200 characters, not only whitespace, exactly one
sentence on a single line.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
