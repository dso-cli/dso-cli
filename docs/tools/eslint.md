# ESLint

ESLint runs on the JavaScript and TypeScript step, together with Semgrep and Trivy. The step is enabled by `*.js`, `*.ts`, or `package.json`.

## Command

```bash
eslint --format json <path>
```

DSO expects a project ESLint setup that already includes the rules you care about, including `eslint-plugin-security` if you want security rules. The CLI does not create an ESLint config.

## Finding

Each message is kept only when the rule id contains `security`, `no-eval`, or `no-implied-eval`. Other ESLint diagnostics are ignored.

| Field | Value |
| --- | --- |
| `type` | `SAST` |
| `tool` | `eslint` |
| `title` | rule id |
| `file`, `line` | from the ESLint message |
| `severity` | `2` is high, `1` is medium, otherwise low |

## Install

```bash
npm install -g eslint eslint-plugin-security
```

The project still needs a local config that loads the plugin. A global install alone does not add rules to a repository.

## See also

- [Semgrep](/tools/semgrep)
- [npm](/tools/npm)
- [Tool catalog](/tools/)
