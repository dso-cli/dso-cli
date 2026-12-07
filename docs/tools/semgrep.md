# Semgrep

Semgrep is the language-agnostic SAST pass. If the binary is on `PATH`, DSO runs it once for every enabled language step: Go, JavaScript or TypeScript, Python, and Java.

## Command

```bash
semgrep --config auto --json <path>
```

`--config auto` selects Semgrep's own rules for the files it finds. DSO does not ship a separate ruleset.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SAST` |
| `tool` | `semgrep` |
| `id` | `semgrep-<check_id>-<path>-<line>` |
| `title` | rule id |
| `description` | rule message |
| `severity` | rule metadata, passed through `mapSeverity` |

Results are kept when Semgrep exits 0 and prints JSON. A non-zero exit drops that tool's rows for the step. The rest of the step still runs.

## Install

```bash
brew install semgrep
# or
pip install semgrep
```

## See also

- [Bandit](/tools/bandit)
- [Gosec](/tools/gosec)
- [ESLint](/tools/eslint)
- [Tool catalog](/tools/)
