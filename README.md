# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/nandorp28/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/nandorp28/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the [make.fun bounty](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1):
a small Node program (`main.ts`, standard library only) that writes one
git commit subject for a Friday 5 PM production hotfix to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

The line names what broke and that it is fixed, in conventional-commit
form, with no filler:

> fix(tax): 16:58 deploy taxed orders at 100%; rate restored

Run it with Node 22 or later:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Licensed under the MIT License; see `LICENSE`.
