# tfsec

tfsec scans Terraform. It runs on the Terraform step, which starts when DSO finds `*.tf` or `*.tfvars`. Checkov, Terrascan, Kics, and a Trivy config scan run in the same step.

## Command

```bash
tfsec <path> --format json
```

## Finding

| Field | Value |
| --- | --- |
| `type` | `IAC` |
| `tool` | `tfsec` |
| `id` | rule id |
| `title` | rule id |
| `description` | rule description |
| `file`, `line` | `location.filename` and `location.start_line` |
| `fixable` | true |

tfsec is in maintenance mode upstream. Aqua's current Terraform rules live in Trivy. DSO still shells out to `tfsec` when the binary exists, and it also runs Trivy config on the same tree.

## Install

```bash
brew install tfsec
```

## See also

- [Checkov](/tools/checkov)
- [Trivy](/tools/trivy)
- [Tool catalog](/tools/)
