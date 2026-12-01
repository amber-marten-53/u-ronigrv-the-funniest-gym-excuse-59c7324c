# The Pillowcase

[![Competition](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![Rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/amber-marten-53/u-ronigrv-the-funniest-gym-excuse-59c7324c/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![Reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/amber-marten-53/u-ronigrv-the-funniest-gym-excuse-59c7324c/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)


An original one-line excuse for [The Funniest Gym Excuse](https://make.fun/competitions/u-ronigrv-the-funniest-gym-excuse-59c7324c). A mundane fight with a fitted sheet becomes a boxing match, with the payoff in the last word.

> I'm skipping the gym today; I tried folding a fitted sheet and my wife had to throw in the pillowcase.

## Run

Requires Node.js 22.18 or later. From the repository root:

```sh
node main.ts
```

The default invocation creates `/output` if necessary and writes only `/output/entry.txt`: UTF-8 text, one line, no trailing newline, between 1 and 200 characters. The environment must permit writes to `/output`.

For isolated local runs, an optional first argument selects an output directory, for example `node main.ts /tmp/gym-excuse-run`. This writes `entry.txt` there instead. The grader uses the default invocation above.

There are no input files, packages to install, runtime network calls, credentials, clocks, or random choices. Every run emits the same bytes.

## Local validation

The public kit keeps its scorer and judge on the server. Local output checks can verify the file contract and reproducibility; they cannot provide an official humor score. Validation artifacts and session records belong outside this repository.

## License

MIT; see [LICENSE](LICENSE).
