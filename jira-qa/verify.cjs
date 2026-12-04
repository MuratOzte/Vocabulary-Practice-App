// Executes production code, never mocks selection/AST/rendering and never calls a model.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const cp = require('node:child_process'), assert = require('node:assert/strict'), crypto = require('node:crypto');
const backend = process.env.QOMMITY_BACKEND;
assert(backend, 'Set QOMMITY_BACKEND to a built backend checkout');
const load = p => require(path.join(backend, p));
const { DiffParserService } = load('packages/core/dist/diff-parser');
const { PromptBuilderService } = load('packages/core/dist/prompt-builder');
const { selectReviewFiles } = load('packages/core/dist/review-context');
const { auditReviewPrompt } = load('packages/core/dist/prompt-coverage');
const { extractReviewContext } = load('tools/review-compare/ast-review.cjs');
const { buildParser, buildMultilingualParsers } = load('tools/review-compare/native-parser.cjs');
const { validateHunks } = load('tools/review-compare/git-snapshot.cjs');
const { verify } = load('tools/review-compare/dedup-correctness/verify.cjs');
const { estimateTokens } = load('tools/review-compare/runtime.cjs');
const caseId = process.argv[2];
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json')));
assert(cases[caseId], 'case must be 19, 21, 25 or 34');
const repo = path.dirname(__dirname);
const git = (...args) => cp.execFileSync('git', ['-C', repo, ...args], {encoding:'utf8'}).trim();
const base = git('rev-parse', 'test/jira-qa-base-20261204');
const head = git('rev-parse', 'HEAD');
const rawDiff = cp.execFileSync('git', ['-C', repo, 'diff', '--no-ext-diff', '--no-textconv', base, head, '--', 'jira-qa'], {encoding:'utf8'});
const files = new DiffParserService().parse(rawDiff, 'exact');
assert.deepEqual(files.map(f => f.filePath).sort(), cases[caseId].map(f => f.path).sort(), 'exact fixture scope');
const selection = selectReviewFiles(files);
assert.deepEqual(selectReviewFiles(files), selection, 'deterministic file selection');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jira-qa-parser-'));
const report = { caseId, base, head, backendCommit: cp.execFileSync('git', ['-C',backend,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  modelCalls:0, tokensAreEstimates:true, selection:selection.summary, files:[] };
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
report.implementationHashes = Object.fromEntries(['packages/core/dist/diff-context.js','packages/core/dist/prompt-builder.js','packages/core/dist/review-context.js','packages/core/dist/review-rules.js','tools/review-compare/ast-review.cjs','tools/review-compare/unchanged-context.cjs'].map(p => [p, sha(fs.readFileSync(path.join(backend,p)))]));
async function main() { try {
  const parser = buildParser(tmp);
  parser.multilingual = buildMultilingualParsers(tmp, files.map(f => f.filePath));
  const builder = new PromptBuilderService();
  for (const expected of cases[caseId]) {
    const file = files.find(f => f.filePath === expected.path);
    const decision = selection.decisions.find(d => d.path === expected.path);
    assert.equal(decision.selected, !expected.selection, expected.path);
    if (expected.selection) assert.equal(decision.reason, expected.selection);
    const original = cp.execFileSync('git',['-C',repo,'show',`${base}:${expected.path}`],{encoding:'utf8'});
    const updated = fs.readFileSync(path.join(repo,expected.path),'utf8');
    assert.equal(original, expected.before, 'immutable base source');
    assert.equal(updated, expected.after, 'immutable head source');
    const row = {path:expected.path, decision, baseSha256:sha(original),headSha256:sha(updated)};
    report.files.push(row);
    if (!decision.selected) continue;
    const changed = validateHunks(file, '\n'+file.hunks.map(h=>h.content).join(''), original, updated);
    const metadata = {prTitle:`CODE-${caseId} blind review challenge`,prAuthor:'MuratOzte',sourceBranch:`test/jira-qa-code${caseId}-20261204`,targetBranch:'test/jira-qa-base-20261204'};
    const result = extractReviewContext({diff:file, original, updated}, parser);
    const normal = builder.buildFileReviewPrompt(file,metadata,null,{fileContent:updated});
    const historical = builder.buildFileReviewPrompt(file,metadata,null,{fileContent:updated,historicalRules:true});
    let telemetry;
    const ast = builder.buildFileReviewPrompt(file,metadata,null,{fileContent:updated,...result.context,onDeduplication:t=>telemetry=t});
    assert.deepEqual(ast.ruleSelection, normal.ruleSelection);
    assert.deepEqual(normal.ruleSelection.builtInRuleIds, expected.ruleIds);
    assert.deepEqual(historical.ruleSelection.builtInRuleIds, []);
    assert.equal(historical.user,normal.user,'rule selection must not alter source evidence');
    if (caseId === '19' || caseId === '21') assert(result.context,'must exercise real AST, not fallback');
    const promptAudit = auditReviewPrompt(file,ast.user);
    assert.deepEqual(promptAudit.invalidReferences,[]);
    for (const side of ['head','merge-base']) assert.deepEqual(promptAudit.coverage[side].uncovered,[]);
    const measured = {path:expected.path,changed,context:result.context,ast,promptAudit};
    row.validation = verify(measured,{original,updated});
    row.astStatus = result.diagnostics.parse;
    row.fallbackReason = result.diagnostics.reason;
    row.renderDeduplication = telemetry;
    row.ruleSelection = normal.ruleSelection;
    row.tokens = Object.fromEntries(Object.entries({normal,ast,historical}).map(([k,p])=>[k,estimateTokens(p.system)+estimateTokens(p.user)]));
    row.prompts = {normal,ast,historical};
    if (expected.bugLine) {
      const line = updated.split('\n').indexOf(expected.bugLine)+1;
      assert(line>0);
      assert(changed.some(c=>c.side==='head' && c.line===line),'oracle defect is on changed head row');
      assert(ast.user.includes(expected.bugLine.trim()),'defect evidence survives final prompt');
      row.oracle = {line,description:expected.bug};
    }
  }
  if (caseId==='19') assert(report.files[0].renderDeduplication.unchangedOverlap>0 || report.files[0].prompts.ast.user.includes('same as head'), 'exercise verified unchanged-context references');
  if (caseId==='21') assert(report.files[0].renderDeduplication.diffOverlap>0,'exercise AST-diff overlap references');
  if (caseId==='25') {
    const override=selectReviewFiles(files,['jira-qa/code25/**','!jira-qa/code25/queue.js','!jira-qa/code25/image.png']);
    assert.equal(override.decisions.find(d=>d.path.endsWith('/queue.js')).selected,true);
    assert.equal(override.decisions.find(d=>d.path.endsWith('/image.png')).reason,'binary');
    report.overrideDecisions=override.decisions;
  }
  const moduleFor = (name, before = false) => {
    const ts = load('node_modules/typescript');
    const p = 'jira-qa/'+name;
    const source = before ? cp.execFileSync('git',['-C',repo,'show',`${base}:${p}`],{encoding:'utf8'}) : fs.readFileSync(path.join(repo,p),'utf8');
    const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.React,jsxFactory:'h'}}).outputText;
    const vm = require('node:vm');
    const scope={exports:{},h:(tag,props,...children)=>({tag,props,children})}; vm.runInNewContext(js,scope,{timeout:1000}); return scope.exports;
  };
  // Independent behavioral witnesses for deliberately introduced regressions.
  // They prove the ground truth, not that an LLM found the bug.
  if(caseId==='19') {
    assert.equal(moduleFor('code19/selection.js',true).selectCards([1,2],0).length,0);
    assert.equal(moduleFor('code19/selection.js').selectCards([1,2],0).length,2);
  }
  if(caseId==='21') {
    assert.equal(moduleFor('code21/authorization.js',true).canSpend(10,10),true);
    assert.equal(moduleFor('code21/authorization.js').canSpend(10,10),false);
  }
  if(caseId==='25') {
    assert.equal(moduleFor('code25/queue.js',true).due([{dueAt:1}],2).length,1);
    assert.equal(moduleFor('code25/queue.js').due([{dueAt:1}],2).length,0);
    assert.equal(moduleFor('code25/handwritten.generated.js').cap(5),50);
    assert.equal(moduleFor('code25/cards.min.js').size(0),5);
    assert.equal(moduleFor('code25/safe.js').label(0),'0');
  }
  if(caseId==='34') {
    assert.throws(()=>moduleFor('code34/contract.ts',true).port('80'));
    assert.equal(moduleFor('code34/contract.ts').port('80'),'801');
    assert.equal(moduleFor('code34/fallback.js').count(0),20);
    assert.equal(moduleFor('code34/safe.ts').enabled(false),false);
    assert.equal(moduleFor('code34/types/api.js').findCard('missing'),undefined);
    assert.equal(moduleFor('code34/Badge.tsx',true).Badge({count:0}).children[0],null);
    assert.equal(moduleFor('code34/Badge.tsx').Badge({count:0}).children[0],0);
    const rejected = Promise.reject(new Error('failure signal'));
    rejected.catch(()=>{});
    await assert.rejects(moduleFor('code34/tests/signal.test.ts',true).checkReject(rejected));
    assert.equal(await moduleFor('code34/tests/signal.test.ts').checkReject(rejected),undefined);
    const py = "import runpy,sys\nm=runpy.run_path(sys.argv[1])\nassert m['due'](1,2) is False\n";
    cp.execFileSync('python3',['-c',py,path.join(repo,'jira-qa/code34/fallback.py')]);
  }
  report.result='PASS';
  const out=process.env.QA_REPORT || path.join(os.tmpdir(),`jira-qa-code${caseId}.json`);
  fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({caseId,result:report.result,selection:report.selection,files:report.files.map(({path,validation,ruleSelection,tokens})=>({path,validation,ruleSelection,tokens})),report:out},null,2));
} finally { fs.rmSync(tmp,{recursive:true,force:true}); } }
main().catch(error => { console.error(error); process.exitCode=1; });
