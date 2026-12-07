# Kics

Kics (Keeping Infrastructure as Code Secure) runs on the Terraform step with Checkov and Terrascan.

## Command

```bash
kics scan -p <path> -o <path>/.kics-results --report-formats json
```

DSO reads `<path>/.kics-results/results.json` after the process exits 0. The directory is left in the project. Delete it if you do not want scan artifacts in the tree.

## Finding

Each file cited by a query becomes one finding.

| Field | Value |
| --- | --- |
| `type` | `IAC` |
| `tool` | `kics` |
| `title` | query name |
| `severity` | query severity |
| `file`, `line` | from the query's file list |

## Install

```bash
brew install kics
```

The old Checkmarx `install.sh` URL is not used. `dso tools --install` follows the catalog command for the current release.

## See also

- [Checkov](/tools/checkov)
- [tfsec](/tools/tfsec)
- [Tool catalog](/tools/)
