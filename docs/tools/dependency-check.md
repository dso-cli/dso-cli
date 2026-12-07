# OWASP Dependency-Check

Dependency-Check is the last dependency scanner on the always-on dependency step. It runs when `dependency-check` is on `PATH`.

## Command

```bash
dependency-check --project DSO-Scan --scan <path> --format JSON --out <path>/.dependency-check-reports
```

DSO then reads `dependency-check-report.json` from that directory. The report directory is created next to the project. Remove it if you do not want the file left behind.

The first run downloads the NVD data and can take a long time. Later audits reuse that cache.

## Finding

Vulnerabilities nested under dependencies become `DEPENDENCY` findings with `tool` set to `dependency-check`. Severity is the Dependency-Check severity string.

## Install

```bash
brew install dependency-check
```

The binary name DSO looks up is `dependency-check`.

## See also

- [Grype](/tools/grype)
- [Snyk](/tools/snyk)
- [Tool catalog](/tools/)
