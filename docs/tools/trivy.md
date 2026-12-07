# Trivy

Trivy is the general-purpose scanner in the audit. DSO calls it on several steps, and it is the secret scanner when Gitleaks is not installed.

## When it runs

| Step | Invocation |
| --- | --- |
| SAST (Go, JavaScript, Python, Java) | `trivy fs <path> --scanners vuln,secret,config` |
| Dependencies | `trivy fs <path> --scanners vuln` |
| Docker | `trivy config <path> --scanners config` |
| Terraform and Kubernetes | `trivy config <path> --scanners config` |
| Secrets, only if Gitleaks is missing | `trivy secret <path>` |

Every call adds `--format json`, `--quiet`, and `--skip-dirs` for `node_modules`, `vendor`, `dist`, `build`, `.git`, virtualenvs, and similar directories.

## What DSO keeps

The parser reads `Results[].Vulnerabilities`. Each vulnerability becomes a finding with:

- `type`: `DEPENDENCY`
- `tool`: `trivy`
- `id`: the CVE or vulnerability id
- `file`: Trivy's `Target`
- `cvss`: NVD v3 score when present
- `fixable`: true

Misconfiguration and secret objects that Trivy emits outside `Vulnerabilities` are not mapped by this parser. Secret coverage in practice comes from [Gitleaks](/tools/gitleaks), [TruffleHog](/tools/trufflehog), and [detect-secrets](/tools/detect-secrets). Infrastructure findings come from [tfsec](/tools/tfsec), [Checkov](/tools/checkov), [Terrascan](/tools/terrascan), and [Kics](/tools/kics).

## Install

```bash
dso tools --install
# or
brew install trivy
```

## See also

- [Tool catalog](/tools/)
- [Grype](/tools/grype)
- [Domain model](/guide/modeling)
