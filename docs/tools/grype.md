# Grype

Grype matches dependencies and filesystems against a vulnerability database. On every audit it runs beside Trivy on the dependency step, which is always enabled.

## Command

```bash
grype <path> -o json --exclude node_modules --exclude vendor --exclude dist --exclude build
```

## Finding

Each match becomes a dependency finding.

| Field | Value |
| --- | --- |
| `type` | `DEPENDENCY` |
| `tool` | `grype` |
| `id` | vulnerability id (often a CVE) |
| `title` | `<id> in <package>` |
| `description` | vulnerability description |
| `cvss` | first reported base score |
| `fixable` | true |

Dedup is by `id`. The same CVE reported by Trivy and by Grype collapses to whichever row was appended first.

## Install

```bash
brew install grype
# or
curl -sSfL https://raw.githubusercontent.com/anchore/grype/main/install.sh | sh -s -- -b "$HOME/.local/bin"
```

## See also

- [Trivy](/tools/trivy)
- [Snyk](/tools/snyk)
- [Tool catalog](/tools/)
