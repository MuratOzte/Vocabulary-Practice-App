# CODE-19 / CODE-21: independent PR fixtures

Eight review experiments. These sources are isolated from the vocabulary application; do not merge the experiment branches into main.

Each head changes only one scenario, relative to `test/dedup-base-20261203`. Sources, this manifest and the runner already exist on the base, so the PR diff contains the code experiment only. No model instructions are embedded in fixture source. Expected results are an evaluation oracle, not a claim of success.

## Reproduce against another Qommity checkout

Build that checkout first: `npm run build -w @qommity/core` from its backend directory. Then, from this vocabulary checkout (with all experiment refs fetched):

```sh
node dedup-tests/verify.cjs /absolute/path/to/qommity-backend 01 origin/test/dedup-base-20261203 origin/test/dedup-01-diff-overlap-20261203 /tmp/dedup-01.json
```

Replace 01 and the head branch with a row from cases.json. The runner reads immutable Git objects rather than the current worktree. It invokes the supplied checkout's real AST extractor, dedup transport and prompt builder. It also supplies full selected contexts to isolate transport guards. Synthetic malformed/chunked inputs are labeled separately. Native parser build tools and the checkout's normal dependencies are required. No review model is invoked.

The JSON output contains Git SHA provenance, exact raw diffs, before/after contexts, AST diagnostics, full prompts, dedup reference ranges, size counts and assertion labels. Character counts are not tokenizer measurements. Source refs and runner should be reviewed before running any repository script.

Transport assertions do not prove model review quality, webhook ingestion, provider truncation handling, or end-to-end production orchestration. AST selection and transport coverage are reported separately, especially for added/deleted files. Another AI should independently inspect prompt references and retained old context, run these checks on its target revision, and record any failures rather than inferring success from PR creation.

## Scenarios

- **01 — AST/diff overlap on both snapshots** (`test/dedup-01-diff-overlap-20261203`): Exact head and merge-base rows already present in the current diff may reference file_diff; changed code must remain in file_diff. Both sides must be exercised.

- **02 — Unchanged context with shifted line coordinates** (`test/dedup-02-shifted-context-20261203`): Unchanged rows outside diff hunks map base n to head n+7. Only verified ranges with a selected exact head row may use same-as-head references. Withhold proof or the selected head row: retain base source.

- **03 — Identical source at different owners and coordinates** (`test/dedup-03-duplicate-text-20261203`): Equal text alone does not authorize a reference: reject a head row carrying old-side code and a correct code row at a wrong coordinate. Unrelated secondScore must remain distinct.

- **04 — Whitespace and exact source byte guards** (`test/dedup-04-exact-bytes-20261203`): A trailing-space, indentation or tab mutation of a visible row must remain inline even if trimming would make it equal. Genuine exact rows still deduplicate.

- **05 — Rename path and snapshot identity** (`test/dedup-05-rename-20261203`): Git must detect a rename. Diff references can be used for exact visible rows on their proper side, but unchanged base/head shortcutting across the rename is forbidden. Wrong explicit source path must preserve the body.

- **06 — Added and fully deleted snapshot coverage** (`test/dedup-06-add-delete-20261203`): Added file only has head content; deleted file only has merge-base content. Zero-count hunks must stay valid. A deleted target can be skipped by the real AST pipeline; report that explicitly, never claim full deletion review from transport-only coverage.

- **07 — Unicode, CRLF and missing final newline** (`test/dedup-07-unicode-crlf-20261203`): Both raw snapshots retain CRLF and have no final newline. Unicode and transport-like strings are source data. Diff No-newline markers cannot become source rows or corrupt coverage.

- **08 — Chunk visibility, malformed diffs and partial-line siblings** (`test/dedup-08-chunk-safety-20261203`): Multiple distant hunks are required. Removing a hunk must restore its source rows; truncated/count-inconsistent/conflicting hunks disable transport dedup. A same-line declaration excerpt must not be treated as the full source row. Short rows stay inline if a reference costs more.

