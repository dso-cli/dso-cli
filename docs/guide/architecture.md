# Architecture

DSO is a local pipeline. The CLI detects what is in a repository, runs the security tools that match that repository, normalizes every result into one finding model, then asks a local Ollama model which few issues actually matter.

**Developed by:** Ismail MOUYAHADA, Platform and DevSecOps Engineer.

## Layers

```
┌──────────────────────────────────────────────┐
│  cmd/          Cobra commands                │
│  audit fix why pr check tools watch          │
│  policy sbom ci completion                   │
└────────────────────┬─────────────────────────┘
                     │
┌────────────────────▼─────────────────────────┐
│  internal/                                   │
│  scanner   findings, steps, dedup            │
│  llm       Ollama client and analysis        │
│  fixer     secret and dependency fixes       │
│  ui        rich output and interactive TUI   │
│  tools     catalog, detection, install       │
│  policy    OPA/Rego and CODEOWNERS           │
│  sbom      CycloneDX and SPDX                │
│  ci        GitHub Actions and GitLab CI      │
│  config    ~/.dso/config and DSO_MODEL       │
└────────────────────┬─────────────────────────┘
                     │
┌────────────────────▼─────────────────────────┐
│  Local processes                             │
│  Trivy, Semgrep, Gitleaks, Grype, Ollama, …  │
└──────────────────────────────────────────────┘
```

The optional web UI is a separate process. Vue runs on port 3000 and the Express API in `web/server.js` runs on port 3001. The API shells out to the same `dso` binary, so the scan model does not change between the terminal and the browser.

See [Domain model](/guide/modeling) for the structs that cross these layers, and the [tool catalog](/tools/) for each scanner.

## What `dso audit` does

`RunFullScan` in `internal/scanner/scanner.go` builds a list of steps. A step runs only when the matching files exist. Steps run one after another. Inside a step, every installed tool for that step runs, the findings are merged, and duplicates are dropped by finding ID.

| Step | Runs when | Tools |
| --- | --- | --- |
| Secrets | Always | Gitleaks, TruffleHog, detect-secrets. Trivy secret scan is the fallback when Gitleaks is missing. |
| SAST Go | `*.go` or `go.mod` | Semgrep, Gosec, Trivy filesystem |
| SAST JavaScript/TypeScript | `*.js`, `*.ts`, or `package.json` | Semgrep, ESLint, Trivy filesystem |
| SAST Python | `*.py`, `requirements.txt`, or `Pipfile` | Semgrep, Bandit, Trivy filesystem |
| SAST Java | `*.java`, `pom.xml`, or `build.gradle` | Semgrep, Trivy filesystem |
| Dependencies | Always | Trivy vulnerability scan, Grype, Snyk, OWASP Dependency-Check |
| Docker | Dockerfile or compose file | Hadolint, Trivy config |
| Terraform | `*.tf` or `*.tfvars` | tfsec, Checkov, Terrascan, Kics, Trivy config |
| Kubernetes | `*.yaml` or `*.yml` | Trivy config |

Missing tools are skipped. A repository with only a README still runs the secret and dependency steps; those steps simply produce nothing if no scanner is installed.

After the steps, `CalculateSummary` counts totals by severity. `dso audit` then sends that summary to Ollama through `internal/llm`. The model is asked for a short summary, a business impact, and the three to five fixes worth doing. The terminal UI prints that analysis. `--interactive` opens the TUI in `internal/ui/interactive.go` on the same finding list.

```
detect files
    → run enabled steps
    → map each tool JSON into Finding
    → deduplicate by ID
    → summary counts
    → Ollama AnalysisResult
    → terminal or TUI
```

## Commands around the scan

| Package | Command | Responsibility |
| --- | --- | --- |
| `internal/llm` | `dso why` | Explains one vulnerability id with Ollama. It does not re-scan. |
| `internal/fixer` | `dso fix` | Removes a secret line, or updates a critical dependency with npm, Go, or pip-audit. |
| `internal/fixer` | `dso pr` | Applies fixes and opens a GitHub or GitLab pull request. |
| `internal/tools` | `dso tools` | Lists the catalog and can install missing binaries. |
| `internal/policy` | `dso policy` | Writes an OPA/Rego policy or a CODEOWNERS file from detected file types. |
| `internal/sbom` | `dso sbom` | Builds CycloneDX 1.4 or SPDX from package manifests. |
| `internal/ci` | `dso ci` | Writes a GitHub Actions or GitLab CI workflow that runs DSO. |
| `internal/scanner` | `dso watch` | Re-runs the audit on an interval. |

`dso check` only talks to Ollama. It confirms the daemon is reachable and that the configured model is installed. The default model is `qwen2.5:7b`, from `DSO_MODEL`, then `~/.dso/config`, then the built-in default.

## Design rules

1. **Local first.** Scan data stays on the machine. The only network call in the analysis path is to the local Ollama server.
2. **Tools are optional.** Every scanner is detected with `exec.LookPath`. DSO degrades to the tools that are actually installed.
3. **One finding shape.** Trivy, Semgrep, Gitleaks, and the others are parsed into `scanner.Finding` before anything else sees them.
4. **Language detection, not configuration.** Steps turn on from filenames (`go.mod`, `package.json`, `*.tf`). There is no project config file for the scan itself.
5. **Confirm destructive fixes.** `dso fix` asks before it edits a file, unless `--auto` is set.

## Where to extend it

**New scanner.** Add a `scanWith…` function that returns `[]Finding`, call it from the matching step in `RunFullScan` or `extended_scanners.go`, and add the binary to the catalog in `internal/tools/detector.go`.

**New fix.** Handle another `Finding.Type` in `AutoFix`. Today only `SECRET` and critical `DEPENDENCY` findings are applied.

**New policy or SBOM format.** Add a case in `internal/policy/generator.go` or `internal/sbom/generator.go`. SBOM output today is CycloneDX and SPDX.

## See also

- [Domain model](/guide/modeling)
- [Tool catalog](/tools/)
- [How scans pick tools](/guide/scanners)
- [Ollama](/guide/ollama)
- [Web interface](/guide/web-interface)
