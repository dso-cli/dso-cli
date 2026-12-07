# Bandit

Bandit is the Python SAST scanner. It runs only on the Python step, which is enabled by `*.py`, `requirements.txt`, or `Pipfile`.

## Command

```bash
bandit -r -f json <path>
```

`-r` walks the tree. `-f json` is what the parser reads.

## Finding

| Field | Value |
| --- | --- |
| `type` | `SAST` |
| `tool` | `bandit` |
| `id` | `bandit-<test_id>-<filename>-<line>` |
| `title` | Bandit test id |
| `description` | issue text |
| `severity` | `issue_severity` |

Confidence is parsed and not stored on the finding. DSO keeps the JSON when Bandit exits 0.

## Install

```bash
pip install bandit
```

On Debian and Ubuntu, prefer `pipx` or the distro package when the system Python is externally managed. `dso tools --install` uses the install command from the catalog.

## See also

- [Semgrep](/tools/semgrep)
- [pip-audit](/tools/pip-audit)
- [Tool catalog](/tools/)
