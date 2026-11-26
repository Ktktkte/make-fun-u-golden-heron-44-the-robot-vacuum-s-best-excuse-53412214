# The Robot Vacuum's Best Excuse

[![make.fun](https://make.fun/badge/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214.svg)](https://make.fun/competitions/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214)
[![Rank](https://make.fun/badge/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214/Ktktkte/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214-v2/rank.svg)](https://make.fun/competitions/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214)
[![Reward](https://make.fun/badge/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214/Ktktkte/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214-v2/reward.svg)](https://make.fun/competitions/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214)

A one-line excuse from a robot vacuum for missing a spot, written for the
[make.fun competition "The Robot Vacuum's Best Excuse"](https://make.fun/competitions/u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214).

## The excuse

> That crumb isn't dirt, it's load-bearing. Remove it and the whole floor comes down.

83 characters. The joke: the vacuum isn't lazy or broken — it has quietly
reclassified the crumb as structural. The absurd engineering logic ("load-
bearing crumb") lands instantly for a tired homeowner, and the second
sentence escalates it into a catastrophe if anyone touches the spot.
Rooted in the vacuum's own world (the crumb it left, its reason to exist),
first-person machine voice, clean turn at the end.

## How it works

`main.ts` (Node 22+) runs a small load → validate → emit pipeline: it reads
the excuse from `line.txt` next to the script — resolved relative to the
script file, never the working directory — validates it (one line, 1–140
characters, not only whitespace) and writes exactly that line, with no
trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
