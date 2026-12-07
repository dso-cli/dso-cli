# Security Scanners

DSO detects the tools on your `PATH` and runs the ones that match the repository. Every tool has an article in the [catalog](/tools/). This page is the pipeline. The articles are the per-tool behavior.

Steps run one after another. Inside a step, each installed tool runs, findings are merged, and rows with the same id collapse.

| Step | Runs when | Tools |
| --- | --- | --- |
| Secrets | Always | [Gitleaks](/tools/gitleaks), [TruffleHog](/tools/trufflehog), [detect-secrets](/tools/detect-secrets) |
| SAST | Go, JavaScript, Python, or Java files | [Semgrep](/tools/semgrep) plus the language tool, and [Trivy](/tools/trivy) |
| Dependencies | Always | [Trivy](/tools/trivy), [Grype](/tools/grype), [Snyk](/tools/snyk), [Dependency-Check](/tools/dependency-check) |
| Docker | Dockerfile or compose file | [Hadolint](/tools/hadolint), [Trivy](/tools/trivy) |
| Terraform | `*.tf` or `*.tfvars` | [tfsec](/tools/tfsec), [Checkov](/tools/checkov), [Terrascan](/tools/terrascan), [Kics](/tools/kics), [Trivy](/tools/trivy) |
| Kubernetes | `*.yaml` or `*.yml` | [Trivy](/tools/trivy) config |

[npm](/tools/npm) and [pip-audit](/tools/pip-audit) are used by `dso fix`, not by this pipeline. [Brakeman](/tools/brakeman), [Docker Bench](/tools/docker-bench), [Syft](/tools/syft), and [OPA](/tools/opa) are in the catalog and are not called from `dso audit`.

The normalized row is a [finding](/guide/modeling). After the steps, Ollama reads the summary and returns an analysis. The finding list is kept either way.

Language tools on the SAST step:

| Files detected | Extra SAST tool |
| --- | --- |
| `*.go`, `go.mod` | [Gosec](/tools/gosec) |
| `*.js`, `*.ts`, `package.json` | [ESLint](/tools/eslint) |
| `*.py`, `requirements.txt`, `Pipfile` | [Bandit](/tools/bandit) |
| `*.java`, `pom.xml`, `build.gradle` | Semgrep and Trivy only |

A missing binary is skipped. The step still finishes with whatever the other tools returned.

## Detection and install

```bash
dso tools
dso tools --all
dso tools --install
```

`dso tools` groups the catalog by category and prints the install command for anything missing. The command is platform-specific. It is the same string stored on each `tools.Tool`.

A manual baseline that covers most repositories:

```bash
brew install trivy gitleaks grype semgrep tfsec hadolint
```

Add the language tool you actually compile: Gosec, Bandit, or ESLint with `eslint-plugin-security`. Python tools on Debian and Ubuntu install more reliably with pipx than with system pip.

## What to install

| You have | Install |
| --- | --- |
| Any repository | Trivy and Gitleaks |
| A lockfile or `go.mod` | Grype as a second dependency database |
| Terraform | tfsec or Checkov. One is enough to start |
| A Dockerfile | Hadolint |
| Python | Bandit for SAST. pip-audit only matters for `dso fix` |
| Go | Gosec |
| JavaScript | ESLint, with a config that loads the security plugin |

## Troubleshooting

```bash
which trivy
trivy --version
dso tools
```

If a tool is installed but marked missing, its directory is not on `PATH`. Go installs land in `$(go env GOPATH)/bin`. pipx installs land in `~/.local/bin`.

## See also

- [Tool catalog](/tools/)
- [Architecture](/guide/architecture)
- [Domain model](/guide/modeling)
- [`dso tools`](/commands/tools)
- [`dso audit`](/commands/audit)
