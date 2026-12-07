# Gitleaks

Gitleaks is the primary secret scanner. The secret step always runs, and Gitleaks runs twice in that step: once in the base scan and once in the extended scan. Both rows use an id derived from the rule and the file, and dedup keeps one.

## Command

```bash
gitleaks detect --source <path> --no-git --format json \
  --exclude-path node_modules --exclude-path vendor \
  --exclude-path dist --exclude-path build --exclude-path .git
```

`--no-git` scans the working tree instead of git history. Gitleaks exits non-zero when it finds a secret. DSO still parses stdout in that case.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SECRET` |
| `tool` | `gitleaks` |
| `severity` | always `CRITICAL` |
| `exploitable` | true |
| `fixable` | true |
| `title` | `Exposed secret: <rule>` |

`dso fix` can delete the reported line after confirmation, or immediately with `--auto`. The secret value itself is not copied into the finding description.

If Gitleaks is not installed, the base secret scan falls back to `trivy secret`. The Trivy parser only maps the vulnerability array, so install Gitleaks when secret detection matters.

## Install

```bash
brew install gitleaks
```

## See also

- [TruffleHog](/tools/trufflehog)
- [detect-secrets](/tools/detect-secrets)
- [`dso fix`](/commands/fix)
- [Tool catalog](/tools/)
