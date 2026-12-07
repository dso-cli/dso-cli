# Terrascan

Terrascan looks for policy violations in infrastructure code. DSO runs it on the Terraform step when `terrascan` is on `PATH`.

## Command

```bash
terrascan scan -i all -t all -o json -d <path>
```

`-i all` selects every IaC provider Terrascan knows. `-t all` selects every policy type. The scan directory is the path passed to `dso audit`.

## Finding

Each entry in `violations` becomes an `IAC` finding. The title is the rule name, the description is the violation description, and the id is derived from the rule. Severity is normalized with `mapSeverity`.

Terrascan is not invoked for a tree that only contains Kubernetes YAML. That tree uses the Kubernetes step and Trivy.

## Install

```bash
brew install terrascan
```

`go install` of the current Terrascan module often fails because the upstream module uses `replace` directives. Prefer the release binary or the catalog install command from `dso tools`.

## See also

- [Checkov](/tools/checkov)
- [Kics](/tools/kics)
- [Tool catalog](/tools/)
