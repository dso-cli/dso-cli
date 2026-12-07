# Gosec

Gosec is the Go SAST scanner. It runs on the Go step, when `*.go` or `go.mod` is present, if `gosec` is on `PATH`.

## Command

```bash
gosec -fmt json ./...
```

The working directory is the path you passed to `dso audit`.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SAST` |
| `tool` | `gosec` |
| `title` | rule id |
| `description` | issue details |
| `severity` | Gosec severity string |

The issue list is the `Issues` array in Gosec's JSON.

## Install

```bash
go install github.com/securego/gosec/v2/cmd/gosec@latest
# or
brew install gosec
```

`GOBIN` or `$(go env GOPATH)/bin` must be on `PATH`, or `dso tools` will report Gosec as missing.

## See also

- [Semgrep](/tools/semgrep)
- [Trivy](/tools/trivy)
- [Tool catalog](/tools/)
