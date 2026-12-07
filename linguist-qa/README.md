# Linguist review fixtures — TEST ONLY, DO NOT MERGE

Eight independent PRs target this frozen baseline, never main. These files are
review inputs, outside the Vocabulary application's src/build. Do not deploy.
Compare OFF and ON exports in normal and AST modes with no custom skip patterns.
ON means enforce; shadow preserves OFF prompts. OFF can already omit binary files.
Full github-linguist signals are diagnostic; production uses context-preserving-v2.
Real compiler outputs are copied unchanged from Qommity's libprotoc 31.1 corpus
(C++, Java, Python, C#, Ruby). Other controls are clearly handwritten fixtures.
PR bodies list expected selected and metadata-only paths. Model findings and paid
token usage are separate checks; offline captures do not prove model quality.
