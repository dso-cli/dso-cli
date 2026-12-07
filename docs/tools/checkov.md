# Checkov

Checkov scans infrastructure as code. In DSO it runs only on the Terraform step, next to tfsec, Terrascan, and Kics. A repository that has YAML but no Terraform does not run Checkov. Kubernetes YAML is scanned with Trivy config only.

## Command

```bash
checkov -d <path> -o json --quiet
```

## Finding

The parser expects one JSON object and reads `results.failed_checks`.

| Field | Value |
| --- | --- |
| `type` | `IAC` |
| `tool` | `checkov` |
| `id` | `checkov-<check_id>-<file>-<line>` |
| `title` | check name |
| `description` | check id |
| `line` | first entry of `file_line_range` |

If Checkov prints a JSON array (several frameworks at once), this parser does not unpack it and those checks are skipped.

## Install

```bash
pipx install checkov
# or
brew install checkov
```

## See also

- [tfsec](/tools/tfsec)
- [Terrascan](/tools/terrascan)
- [Kics](/tools/kics)
- [Tool catalog](/tools/)
