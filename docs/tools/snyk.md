# Snyk

Snyk is an optional dependency scanner on the same step as Trivy, Grype, and Dependency-Check. It runs only when the `snyk` binary is on `PATH`.

## Command

```bash
snyk test --json <path>
```

Snyk needs its own authentication. DSO does not log in for you. If the command fails or prints nothing, that tool contributes zero findings and the other dependency scanners continue.

## Finding

| Field | Value |
| --- | --- |
| `type` | `DEPENDENCY` |
| `tool` | `snyk` |
| `id` | `snyk-<id>-<package>` |
| `title` | Snyk title |
| `severity` | Snyk severity string |

`fixable` is set. `dso fix` only auto-updates critical dependency findings, and the npm path expects a title shaped like `… in <package>`.

## Install

```bash
npm install -g snyk
snyk auth
```

## See also

- [Grype](/tools/grype)
- [Dependency-Check](/tools/dependency-check)
- [Tool catalog](/tools/)
