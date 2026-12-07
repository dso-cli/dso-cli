# TruffleHog

TruffleHog is the second secret scanner on the always-on secret step. It runs when `trufflehog` is on `PATH`, after Gitleaks.

## Command

```bash
trufflehog filesystem <path> --json --no-verification
```

`--no-verification` skips live calls to the services that issued a token. Findings are candidates, not confirmed-active credentials.

Output is newline-delimited JSON. DSO reads each line's detector name and redacted value.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SECRET` |
| `tool` | `trufflehog` |
| `severity` | `CRITICAL` |
| `title` | detector name |

As with Gitleaks, a non-zero exit is still parsed when stdout contains JSON.

## Install

```bash
brew install trufflehog
```

The module path for a Go install is the current TruffleHog v3 command path published by TruffleSecurity. `dso tools --install` uses the catalog command for your OS.

## See also

- [Gitleaks](/tools/gitleaks)
- [detect-secrets](/tools/detect-secrets)
- [Tool catalog](/tools/)
