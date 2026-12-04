# Jira review QA — test fixtures, do not merge

These branches intentionally introduce defects for evaluating Qommity review prompts.
They do not change the Vocabulary application. Each PR compares against the shared
`test/jira-qa-base-20261204` branch; comparing against main adds unrelated setup.

1. Download prompt comparison for the PR in Qommity.
2. Give ONLY the exported system/user prompt to web ChatGPT first. Ask it to follow
   that system instruction and return the required findings JSON. Do not reveal
   cases.json or this PR's answer key until its findings have been saved.
3. Then compare findings with cases.json: path, changed head line, root cause,
   true positives, missed defects, false positives on safe controls. Do not count
   excluded generated/dependency/binary artifacts as missed defects.
4. Record Normal and AST results separately. No model quality or actual API cost
   can be inferred from the offline checks or estimated prompt token counts.

## Offline reproduction

With the fixture branch checked out and a built Qommity backend checkout available:

```
npm run build -w @qommity/shared -w @qommity/core # in backend
QOMMITY_BACKEND=/absolute/path/to/qommity-backend node jira-qa/verify.cjs 19
```

Use 21, 25, or 34 on the corresponding branch. The runner loads actual production
parser, selection, AST context builder and prompt renderer from QOMMITY_BACKEND;
no provider/database/model adapter is used. Local report goes to /tmp by default.
GitHub PR descriptions contain the expected limitations and closure criteria.
