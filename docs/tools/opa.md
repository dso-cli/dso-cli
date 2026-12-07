# Open Policy Agent

OPA is the policy engine DSO targets when it writes Rego. `dso audit` does not run `opa eval`. `dso policy` generates a policy file you can evaluate yourself.

## What gets written

```bash
dso policy --type opa .
```

`GenerateOPAPolicy` looks at the tree and writes a Rego package named `dso.security`. The file always includes deny rules for a few well-known secret prefixes (AWS access key ids, live Stripe keys, GitHub tokens). If the tree contains a Dockerfile, Terraform, or YAML, extra deny rules for those layouts are included.

```bash
dso policy --type codeowners .
```

writes a CODEOWNERS file. That path does not need the `opa` binary.

## Evaluating the policy

Install OPA, then evaluate the generated file against your own input document:

```bash
brew install opa
opa eval --data policy.rego --input input.json 'data.dso.security'
```

DSO does not build `input.json` and does not compare policy denies with scan findings.

## See also

- [`dso policy`](/commands/policy)
- [Domain model](/guide/modeling)
- [Tool catalog](/tools/)
