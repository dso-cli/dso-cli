# Syft

Syft, from Anchore, generates a software bill of materials. DSO lists it in the catalog and can install the `syft` binary. `dso sbom` does not call Syft.

## What `dso sbom` does instead

`internal/sbom` reads manifests directly:

| Manifest | Ecosystem |
| --- | --- |
| `package.json` | npm, via `npm list --json --depth=0` |
| `go.mod` | Go modules |
| `requirements.txt` or `Pipfile` | Python |
| `pom.xml` | Maven |

The result is a `Document` with components (`name`, `version`, `purl`). Formats are CycloneDX 1.4 and SPDX:

```bash
dso sbom --format cyclonedx .
dso sbom --format spdx .
```

Install Syft when you want Anchore's own SBOM on the side. The DSO command remains the manifest reader above.

## Install

```bash
brew install syft
```

## See also

- [`dso sbom`](/commands/sbom)
- [Domain model](/guide/modeling)
- [Tool catalog](/tools/)
