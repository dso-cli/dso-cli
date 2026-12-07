# Tool catalog

DSO ships a catalog of 22 tools in `internal/tools/detector.go`. `dso tools` shows which binaries are on `PATH`. `dso audit` calls only the tools that match the files in the repository. Some catalog entries are used later, by `dso fix`, `dso sbom`, or `dso policy`, and are not part of the audit loop.

Install anything missing with `dso tools --install`, or with the command printed for that tool.

## Used during `dso audit`

| Tool | Article | Step |
| --- | --- | --- |
| Trivy | [Trivy](/tools/trivy) | SAST, dependencies, Docker, Terraform, Kubernetes, secret fallback |
| Semgrep | [Semgrep](/tools/semgrep) | Go, JavaScript, Python, Java |
| Bandit | [Bandit](/tools/bandit) | Python |
| ESLint | [ESLint](/tools/eslint) | JavaScript and TypeScript |
| Gosec | [Gosec](/tools/gosec) | Go |
| Grype | [Grype](/tools/grype) | Dependencies |
| Snyk | [Snyk](/tools/snyk) | Dependencies |
| OWASP Dependency-Check | [Dependency-Check](/tools/dependency-check) | Dependencies |
| Gitleaks | [Gitleaks](/tools/gitleaks) | Secrets |
| TruffleHog | [TruffleHog](/tools/trufflehog) | Secrets |
| detect-secrets | [detect-secrets](/tools/detect-secrets) | Secrets |
| tfsec | [tfsec](/tools/tfsec) | Terraform |
| Checkov | [Checkov](/tools/checkov) | Terraform |
| Terrascan | [Terrascan](/tools/terrascan) | Terraform |
| Kics | [Kics](/tools/kics) | Terraform |
| Hadolint | [Hadolint](/tools/hadolint) | Docker |

## Catalogued, used outside the audit loop

| Tool | Article | Where DSO uses it |
| --- | --- | --- |
| npm | [npm](/tools/npm) | `dso fix` runs `npm audit fix` for critical dependency findings |
| pip-audit | [pip-audit](/tools/pip-audit) | `dso fix` runs `pip-audit --fix` for Python |
| Brakeman | [Brakeman](/tools/brakeman) | Scanner function exists. The audit steps do not schedule Ruby |
| Docker Bench | [Docker Bench](/tools/docker-bench) | Install and status only |
| Syft | [Syft](/tools/syft) | Install and status. `dso sbom` reads manifests itself |
| OPA | [OPA](/tools/opa) | `dso policy` writes Rego. It does not execute `opa` during audit |

## Reading an article

Each article says when the binary is launched, which command DSO runs, and how the JSON becomes a [finding](/guide/modeling). Severity strings are normalized by `mapSeverity`: `CRIT` is critical, `MODERATE` is medium, and an unknown label becomes `INFO`.

## See also

- [Architecture](/guide/architecture)
- [Domain model](/guide/modeling)
- [Scan pipeline](/guide/scanners)
- [`dso tools`](/commands/tools)
