# Domain model

Every scanner speaks a different JSON dialect. DSO keeps one model from the moment a tool exits until the terminal, the TUI, or the web API renders the result. The types below live in `internal/scanner`, `internal/llm`, `internal/tools`, and `internal/sbom`.

## Finding

A finding is one issue from one tool.

| Field | Meaning |
| --- | --- |
| `id` | Stable key used for deduplication. Often the CVE or `tool-rule-file-line`. |
| `type` | `SAST`, `SECRET`, `DEPENDENCY`, `IAC`, or `CONTAINER`. |
| `severity` | `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, or `INFO`. |
| `title`, `description` | Short label and the tool's own explanation. |
| `file`, `line`, `column` | Location when the tool provides one. |
| `rule_id` | Upstream rule, when parsed. |
| `tool` | Binary that produced the row: `trivy`, `semgrep`, `gitleaks`, and so on. |
| `fixable` | The fixer may attempt this row. Secrets and most scanner rows are marked fixable. |
| `fix` | Optional command or patch text. |
| `exploitable` | Set for secrets. The model is asked to judge exploitability again in the analysis. |
| `cvss` | Base score when the tool reports one. |
| `timestamp` | When the row was created. |

`mapSeverity` folds vendor strings onto that scale. `CRITICAL` and `CRIT` become critical. `MODERATE` becomes medium. Anything else becomes `INFO`.

Two findings with the same `id` collapse to one. The merge happens at the end of each scan step, so Gitleaks running in both the base secret scan and the extended secret scan does not double-count.

## Scan result

```
ScanResults
  path
  timestamp
  findings[]
  summary
    total, critical, high, medium, low, info, fixable, exploitable
```

`CalculateSummary` walks `findings` once. The counts the AI sees are these numbers plus the grouped critical, high, and medium rows. Info and low findings are kept in the list and in the summary, and they are not sent as individual rows in the default prompt.

## Analysis

Ollama does not replace the finding list. It returns a second object, `AnalysisResult`:

| Field | Meaning |
| --- | --- |
| `summary` | Two-line reading of the scan. |
| `critical`, `high`, `medium`, `low` | Short strings, not the original findings. |
| `false_positives` | Optional ids or titles the model wants ignored. |
| `business_impact` | Why the set matters for this repository. |
| `top_fixes` | Ordered fixes. |

Each fix has `title`, `description`, `command`, `patch`, `file`, `line`, and `priority`. `dso fix` does not apply `top_fixes` blindly. It walks the original findings and only edits `SECRET` rows and critical `DEPENDENCY` rows.

`dso why` is a third, smaller call. The prompt is the vulnerability id and the project path. There is no `Finding` lookup in that command.

## Tool catalog

`tools.Tool` is the install-time record, separate from a finding:

| Field | Meaning |
| --- | --- |
| `Name`, `Description` | What `dso tools` prints. |
| `Command` | Binary looked up on `PATH`. |
| `InstallCmd` | Platform-specific install line. |
| `Installed`, `Version` | Filled in at detection time. |

Categories are `SAST`, `Dependencies`, `Secrets`, `IaC`, `Containers`, `SBOM`, and `Compliance`. A category describes the catalog. It is not the same string as `Finding.Type`. Trivy is catalogued as SAST and still emits `DEPENDENCY` findings, because the parser reads Trivy's vulnerability list.

## SBOM document

`dso sbom` does not store findings. It builds:

```
Document
  format        cyclonedx or spdx
  version
  timestamp
  components[]
    type, name, version, purl, properties
```

Components come from manifests: `package.json`, `go.mod`, `requirements.txt` or `Pipfile`, and `pom.xml`. CycloneDX is emitted as spec 1.4. SPDX is the other accepted format. Syft is in the tool catalog for install and detection. The generator does not shell out to Syft.

## Policy document

`dso policy` writes files, not findings.

- `opa` / `rego` writes a Rego package `dso.security` with deny rules for common secret prefixes and, when the tree contains them, Docker, Terraform, and Kubernetes hints.
- `codeowners` writes a CODEOWNERS file from repository layout.

The policy is regenerated from detected file types. It is not evaluated against scan findings inside `dso audit`.

## Configuration

There is one setting that changes behavior:

1. Environment variable `DSO_MODEL`
2. `DSO_MODEL=` in `~/.dso/config`
3. Built-in default `qwen2.5:7b`

`OLLAMA_HOST` selects the daemon. Default is the local Ollama port `11434`. Nothing in the scan model is read from a repository config file.

## How a row moves

```
tool stdout (JSON)
    → parser in internal/scanner
    → Finding
    → step-level dedup
    → ScanResults.Findings
    → Summary
    → prompt text (counts + critical/high/medium)
    → Ollama
    → AnalysisResult
    → rich output, TUI, or web API
```

The web API returns the same scan and analysis. It does not define a second finding schema.

## See also

- [Architecture](/guide/architecture)
- [Tool catalog](/tools/)
- [audit](/commands/audit)
- [why](/commands/why)
- [sbom](/commands/sbom)
- [policy](/commands/policy)
