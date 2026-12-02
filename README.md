# tiny-spreadsheet-01

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/momota060127-ui/tiny-spreadsheet-01/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/momota060127-ui/tiny-spreadsheet-01/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A tiny spreadsheet evaluator built for the [tiny-spreadsheet-01](https://make.fun/c/tiny-spreadsheet-01-run-20261201) bounty.

## Design

- Tokenizer and recursive-descent parser (prefix > left-assoc `^`).
- Excel coercions and left-to-right first-error propagation.
- Syntactic cycle detection (`#CIRC!`).
- Reference-vs-value aggregate/lookup semantics.
- UTC-normalized Excel serial dates.