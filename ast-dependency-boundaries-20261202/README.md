# AST dependency boundary fixtures

Eight independent review test PRs against this seeded baseline. Each head introduces a deliberate runtime regression. Keep these test branches unmerged.

01. destructured-alias: The localLimit binding is the alias of settings.remote, not the unrelated top-level remote.
02. temporal-shadowing: The inner limit shadows the outer limit across the complete lexical scope.
03. type-value-namespace: The annotation refers to type Token; the same-named runtime value cannot supply token.ttl.
04. recursive-cycle: even and odd form a dependency cycle; extraction must terminate without duplicating either helper.
05. receiver-isolation: The property on other and the private field on this are different bindings.
06. import-alias: clean resolves to normalize imported from ./normalizer, not the sibling-local string.
07. unicode-crlf-shift: Multibyte Unicode and CRLF must retain exact source bytes after a one-row insertion.
08. same-line-siblings: Two independent dependency declarations occupy one physical source row; preserve both without inventing a partial-row transport reference.
