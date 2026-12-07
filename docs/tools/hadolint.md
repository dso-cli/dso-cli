# Hadolint

Hadolint lints Dockerfiles. It runs on the Docker step, which is enabled by a file named `Dockerfile`, a `*.dockerfile` file, or `docker-compose.yml`. Trivy config runs in the same step.

## Command

DSO walks the tree, collects Dockerfiles, and runs:

```bash
hadolint --format json <Dockerfile>
```

once per file.

## Finding

| Field | Value |
| --- | --- |
| `type` | `CONTAINER` |
| `tool` | `hadolint` |
| `id` | `hadolint-<code>-<file>-<line>` |
| `title` | rule code, such as `DL3002` |
| `severity` | `error` → high, `warning` → medium, otherwise low |

`dso fix` does not rewrite Dockerfiles. `CONTAINER` is not one of the types the fixer handles.

## Install

```bash
brew install hadolint
```

## See also

- [Trivy](/tools/trivy)
- [Docker Bench](/tools/docker-bench)
- [Tool catalog](/tools/)
