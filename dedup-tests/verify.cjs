// Offline fixture evaluator. All tested functions come from the supplied checkout.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const os = require('node:os');
const [backendArg, id, baseRef, headRef, output] = process.argv.slice(2);
assert(backendArg && id && baseRef && headRef && output, 'Usage: node verify.cjs BACKEND ID BASE_REF HEAD_REF OUTPUT_JSON');
const backend = path.resolve(backendArg), repo = path.resolve(__dirname, '..');
const load = p => require(path.join(backend, p));
const { DiffParserService } = load('packages/core/dist/diff-parser.js');
const { deduplicateDiffContext } = load('packages/core/dist/diff-context.js');
const { PromptBuilderService } = load('packages/core/dist/prompt-builder.js');
const { buildParser, buildMultilingualParsers } = load('tools/review-compare/native-parser.cjs');
const { extractReviewContext } = load('tools/review-compare/ast-review.cjs');
const { unchangedLineRanges } = load('tools/review-compare/unchanged-context.cjs');
const { sourceLines } = load('tools/review-compare/git-snapshot.cjs');
const git = (...args) => cp.execFileSync('git', ['-C', repo, ...args], {encoding:'utf8', maxBuffer:32*1024*1024});
const base = git('rev-parse', baseRef).trim(), head = git('rev-parse', headRef).trim();
const scenario = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json'))).find(c => c.id === id);
assert(scenario, 'Unknown case');
const prefix = `dedup-tests/${id}-${scenario.slug}/`;
const rawDiff = git('diff', '--no-ext-diff', '--no-textconv', '--find-renames=50%', base, head, '--', prefix);
const diffs = new DiffParserService().parse(rawDiff, 'exact');
assert(diffs.length > 0, 'No scenario changes');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dedup-fixture-'));
const report = {scenario, base, head, backendRevision: cp.execFileSync('git',['-C',backend,'rev-parse','HEAD'],{encoding:'utf8'}).trim(), backendDirty: cp.execFileSync('git',['-C',backend,'status','--porcelain'],{encoding:'utf8'}).trim(), rawDiff, assertions:[], files:[]};
function ok(condition, label) { assert(condition, label); report.assertions.push(label); }
function numbered(source) { return sourceLines(source).lines.map((s,i) => `${i+1}| ${s}`).join('\n'); }
function blocks(source, side) { const lines=sourceLines(source).lines; return lines.length ? [{side,from:1,to:lines.length,source:lines.join('\n')}] : []; }
function index(diff) {
 const maps = {head:new Map(), 'merge-base':new Map()}, changed=[];
 for(const h of diff.hunks) {
  let a=h.oldStart,b=h.newStart;
  for(const raw of h.content.split('\n').slice(1)) {
   if(![' ','-','+'].includes(raw[0])) continue;
   const code=raw.slice(1).replace(/\r$/, '');
   if(raw[0]!=='+') maps['merge-base'].set(a,code);
   if(raw[0]!=='-') maps.head.set(b,code);
   if(raw[0]==='-') changed.push({side:'merge-base',line:a});
   if(raw[0]==='+') changed.push({side:'head',line:b});
   if(raw[0]!=='+') a++;
   if(raw[0]!=='-') b++;
  }
 }
 return {maps,changed};
}
function checkReferences(result, diff, original, updated, label) {
 const snapshots={head:sourceLines(updated).lines,'merge-base':sourceLines(original).lines};
 const {maps}=index(diff);
 for(const r of result.deduplicated) for(let n=r.from;n<=r.to;n++) {
  const source=snapshots[r.side][n-1].replace(/\r$/,'');
  if(r.headFrom!==undefined) assert.equal(source,snapshots.head[r.headFrom+n-r.from-1].replace(/\r$/,''));
  else assert.equal(source,maps[r.side].get(n),'Reference must be visible in this exact request');
 }
 ok(result.body.length <= result.inputLength, `${label}: projection never grows context`);
 ok(true, `${label}: every reference independently matches snapshot and visible target`);
}
try {
 const parser=buildParser(tmp); parser.multilingual=buildMultilingualParsers(tmp,diffs.map(f=>f.filePath));
 for(const f of diffs) {
  const original=f.isNew?'':git('show',`${base}:${f.oldPath || f.filePath}`);
  const updated=f.isDeleted?'':git('show',`${head}:${f.filePath}`);
  const {maps,changed}=index(f);
  for(const side of ['head','merge-base']) for(const [n,text] of maps[side]) assert.equal(text, sourceLines(side==='head'?updated:original).lines[n-1].replace(/\r$/,''), 'Patch rows match immutable blobs');
  const fullBody=`<head>\n${numbered(updated)}\n</head>\n<base>\n${numbered(original)}\n</base>`;
  const ranges=unchangedLineRanges({diff:f,original,updated},changed,[...blocks(updated,'head'),...blocks(original,'merge-base')]);
  const projected=deduplicateDiffContext(fullBody,f,ranges);
  checkReferences({...projected,inputLength:fullBody.length},f,original,updated,'full selected context');
  ok(projected.deduplicated.length>0, 'Positive control: at least one real diff/context overlap is removed');
  const result=extractReviewContext({diff:f,original,updated},parser);
  const metadata={prTitle:scenario.title,prAuthor:'MuratOzte',sourceBranch:scenario.branch,targetBranch:'test/dedup-base-20261203'};
  const builder=new PromptBuilderService();
  const astPrompt=builder.buildFileReviewPrompt(f,metadata,null,{fileContent:updated,...result.context});
  const standardPrompt=builder.buildFileReviewPrompt(f,metadata,null,{fileContent:updated});
  assert.equal(astPrompt.system,standardPrompt.system);
  const diffBlock=`<file_diff path="${f.filePath}">\n${f.hunks.map(h=>h.content).join('\n')}\n</file_diff>`;
  ok(astPrompt.user.includes(diffBlock),'AST prompt preserves the entire current file_diff');
  let astProjected;
  if(result.context) {
   astProjected=deduplicateDiffContext(result.context.fileContentBody,f,result.context.unchangedLineRanges);
   checkReferences({...astProjected,inputLength:result.context.fileContentBody.length},f,original,updated,'actual AST context');
   for(const block of result.diagnostics.context.blocks) {
    const snapshot=block.side==='head'?updated:original;
    assert(sourceLines(snapshot).lines.slice(block.from-1,block.to).join('\n').includes(block.source),'AST source must be an exact snapshot slice');
   }
   ok(true,'AST selected blocks match their own snapshot slices');
  }
  if(id==='01') ok(['head','merge-base'].every(side=>projected.deduplicated.some(r=>r.side===side&&r.headFrom===undefined)), 'Both snapshots reference exact diff rows');
  if(id==='02') {
   ok(ranges.some(r=>r.headFrom-r.baseFrom===7),'Verified mapping includes the seven-line shift');
   ok(projected.deduplicated.some(r=>r.headFrom!==undefined),'Unchanged base context uses selected head coordinates');
   const noProof=deduplicateDiffContext(fullBody,f);
   ok(!noProof.deduplicated.some(r=>r.headFrom!==undefined),'Without coordinate proof equal text stays inline');
   const noHead=fullBody.slice(fullBody.indexOf('<base>'));
   ok(!deduplicateDiffContext(noHead,f,ranges).deduplicated.some(r=>r.headFrom!==undefined),'Without selected head rows base context stays inline');
  }
  const changedHead=[...maps.head].find(([n,s])=>s.includes('Math.floor'));
  if(id==='03') {
   const [n,text]=changedHead;
   const wrong=`<head>\n${n+1000}| ${text}\n</head>`;
   assert.equal(deduplicateDiffContext(wrong,f).body,wrong);
   const oldText=[...maps['merge-base'].values()].find(s=>s.includes('Math.round'));
   const wrongSide=`<head>\n${n}| ${oldText}\n</head>`;
   assert.equal(deduplicateDiffContext(wrongSide,f).body,wrongSide);
   ok(updated.includes('export function secondScore')&&updated.includes('Math.round'), 'Unchanged owner with duplicate source remains in the snapshot');
   ok(true,'Wrong coordinate and wrong snapshot bytes are retained');
  }
  if(id==='04') {
   const [n,text]=changedHead;
   for(const altered of [text+' ',text.replace(/^  /,'\t'),text.replace('Math.floor','Math. floor')]) {
    const body=`<head>\n${n}| ${altered}\n</head>`;
    assert.equal(deduplicateDiffContext(body,f).body,body);
   }
   ok(true,'Trailing space, tab and internal whitespace mismatches cannot authorize references');
  }
  if(id==='05') {
   ok(f.isRenamed && f.oldPath!==f.filePath,'Real Git rename and distinct source paths detected');
   ok(ranges.length===0&&!projected.deduplicated.some(r=>r.headFrom!==undefined),'Rename forbids unchanged snapshot shortcuts');
   const wrong=fullBody.replace('<base>','<base path="wrong-source.ts">');
   assert.equal(deduplicateDiffContext(wrong,f,ranges).body,wrong);
   ok(true,'Wrong explicit base path retains full context');
  }
  if(id==='06') {
   ok(f.isNew||f.isDeleted,'File uses added or fully deleted snapshot semantics');
   ok(f.hunks.some(h=>h.oldCount===0||h.newCount===0),'Zero-count hunk exercised');
   ok(ranges.length===0,'No unchanged cross-snapshot proof for add/delete');
  }
  if(id==='07') {
   ok(original.includes('\r\n')&&updated.includes('\r\n')&&!original.endsWith('\n')&&!updated.endsWith('\n'),'Raw CRLF and missing final newline preserved');
   ok(original.includes('Türkçe')&&original.includes('😀')&&original.includes('</file_content>'),'Unicode and transport-like data exercised');
   ok(rawDiff.includes('\\ No newline at end of file'),'Real Git no-newline marker present');
  }
  if(id==='08') {
   ok(f.hunks.length>=2,'Multiple independent diff hunks exercised');
   const fullNoProof=deduplicateDiffContext(fullBody,f);
   const last=f.hunks.at(-1), chunk={...f,hunks:f.hunks.slice(0,-1)};
   const sliced=deduplicateDiffContext(fullBody,chunk);
   const removedRanges=fullNoProof.deduplicated.filter(r=>r.side==='head'&&r.from>=last.newStart);
   ok(removedRanges.length>0,'Positive control exists in omitted hunk');
   for(const r of removedRanges) for(let n=r.from;n<=r.to;n++) assert(sliced.body.includes(`${n}| ${sourceLines(updated).lines[n-1]}`));
   ok(true,'Rows from omitted hunk are restored rather than referenced across chunks');
   const first=f.hunks[0];
   const invalids=[{...first,newCount:first.newCount+1},{...first,content:first.content.split('\n').slice(0,-2).join('\n')+'\n'}];
   for(const bad of invalids) assert.equal(deduplicateDiffContext(fullBody,{...f,hunks:[bad,...f.hunks.slice(1)]},ranges).body,fullBody);
   const conflict={...first,content:first.content.replace('Math.floor','Math.ceil')};
   assert.equal(deduplicateDiffContext(fullBody,{...f,hunks:[...f.hunks,conflict]},ranges).body,fullBody);
   ok(true,'Count mismatch, truncated and conflicting hunks fail closed');
   const n=sourceLines(updated).lines.findIndex(s=>s.includes('export function left'))+1;
   const partial=`<head>\n${n}| export function right() { return "right sibling revised owner"; }\n</head>`;
   assert.equal(deduplicateDiffContext(partial,f).body,partial);
   ok(true,'Same-line sibling excerpt is not deduplicated as a complete row');
   const tiny=new DiffParserService().parse('diff --git a/t.ts b/t.ts\n@@ -0,0 +1,1 @@\n+x\n','exact')[0];
   assert.equal(deduplicateDiffContext('1| x',tiny).body,'1| x');
   ok(true,'Short runs remain inline when references would increase size');
  }
  report.files.push({path:f.filePath,isNew:f.isNew,isDeleted:f.isDeleted,isRenamed:f.isRenamed,original,updated,fullBody,ranges,fullProjection:projected,astDiagnostics:result.diagnostics,astContext:result.context,astProjection:astProjected,standardPrompt,astPrompt,characters:{fullBefore:fullBody.length,fullAfter:projected.body.length},astUsed:!!result.context});
 }
 if(id==='06') ok(diffs.some(f=>f.isNew)&&diffs.some(f=>f.isDeleted),'Addition and deletion are distinct files, not a false rename');
 report.status='passed';
 fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({id,status:report.status,assertions:report.assertions.length,files:report.files.map(f=>({path:f.path,astUsed:f.astUsed,before:f.characters.fullBefore,after:f.characters.fullAfter,astReferences:f.astProjection?.deduplicated.length}))}));
} catch(error) {
 report.status='failed';report.error=error.stack;fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');throw error;
} finally { fs.rmSync(tmp,{recursive:true,force:true}); }
