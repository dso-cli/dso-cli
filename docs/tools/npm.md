# npm

npm is in the catalog because Node projects are detected from `package.json`, and because `dso fix` uses npm to update a vulnerable package. `dso audit` does not run `npm audit`.

## During an audit

A `package.json` turns on the JavaScript SAST step: Semgrep, ESLint, and Trivy. Dependency CVEs for Node packages come from Trivy, Grype, Snyk, or Dependency-Check, not from `npm audit`.

## During a fix

For a critical `DEPENDENCY` finding, `fixNPMDependency` runs:

```bash
npm audit fix --package-lock-only
```

The command's exit status is ignored. The reported fix text uses the last word of the finding title as the package name, so the title has to look like `CVE-… in lodash`.

## Install

Node.js provides `npm`. DSO treats a missing `npm` binary as a missing catalog tool.

## See also

- [ESLint](/tools/eslint)
- [pip-audit](/tools/pip-audit)
- [`dso fix`](/commands/fix)
- [Tool catalog](/tools/)
