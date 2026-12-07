# pip-audit

pip-audit is the Python fix tool. It is not called while `dso audit` collects findings. Python CVEs during an audit come from Trivy, Grype, Snyk, and Dependency-Check. Bandit covers Python SAST.

## During a fix

`dso fix` calls pip-audit for a Python dependency update:

```bash
pip-audit --fix
```

The working directory is the project path. If `pip-audit` is not on `PATH`, the Python fix stops and tells you to update the dependency manually.

## Install

```bash
pipx install pip-audit
```

Use pipx or a virtualenv on distributions that block system-wide pip installs.

## See also

- [Bandit](/tools/bandit)
- [npm](/tools/npm)
- [`dso fix`](/commands/fix)
- [Tool catalog](/tools/)
