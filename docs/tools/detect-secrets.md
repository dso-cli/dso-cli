# detect-secrets

detect-secrets is the third secret scanner. It runs on the secret step when the `detect-secrets` binary is on `PATH`.

DSO runs:

```bash
detect-secrets scan <path> --baseline <path>/.secrets.baseline
```

If `.secrets.baseline` is missing, detect-secrets exits with an error and DSO keeps no rows from this tool. Create a baseline in the repository when you want this scanner to participate. Matches that are already in the baseline are omitted by detect-secrets itself.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SECRET` |
| `tool` | `detect-secrets` |
| `severity` | `CRITICAL` |
| `fixable` | true |

The line number from the detect-secrets report is kept, which is what `dso fix` needs in order to delete a single line.

## Install

```bash
pipx install detect-secrets
```

## See also

- [Gitleaks](/tools/gitleaks)
- [TruffleHog](/tools/trufflehog)
- [Tool catalog](/tools/)
