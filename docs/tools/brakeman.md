# Brakeman

Brakeman scans Ruby on Rails applications. The function `scanWithBrakeman` is implemented. `dso audit` never selects it.

## What the code does

`scanSASTExtended` calls Brakeman only when the language argument is `ruby`. `RunFullScan` schedules Go, JavaScript, Python, and Java. It does not look for a `Gemfile` or `*.rb`, so a Rails repository is not given a Brakeman step.

`dso tools` still lists Brakeman and can install it. Installing it does not change an audit until a Ruby step is wired in.

## Command the function would run

```bash
brakeman -f json <path>
```

Parsed warnings would be `SAST` findings with `tool` set to `brakeman`.

## Install

```bash
gem install brakeman
```

## See also

- [Semgrep](/tools/semgrep)
- [Architecture](/guide/architecture)
- [Tool catalog](/tools/)
