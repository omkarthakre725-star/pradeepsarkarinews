const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

function makeStorage() {
  const store = {};
  return {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); }
  };
}

// 1. Verify CPCT static bank + 50 simulated runs of dynamic generator & shuffleExamQuestions
const cpctQCode = fs.readFileSync('js/cpct-exam-questions.js', 'utf8');
const cpctEngCode = fs.readFileSync('js/cpct-exam-engine.js', 'utf8');

const cpctCtx = {
  console, Math, Date, JSON, Array, Object, String, Number, Set, Map,
  localStorage: makeStorage(),
  document: { addEventListener: () => {}, getElementById: () => null },
  window: { addEventListener: () => {} }
};
vm.createContext(cpctCtx);
vm.runInContext(cpctQCode + '\n' + cpctEngCode + '\nthis._cpctQs = CPCT_EXAM_QUESTIONS; this._cpctEng = CPCT_EXAM;', cpctCtx);

const cpctStatic = cpctCtx._cpctQs;
assert(cpctStatic.length === 100, `Expected 100 CPCT static questions, got ${cpctStatic.length}`);

const cpctIds = new Set();
cpctStatic.forEach((q, idx) => {
  assert(q.id && !cpctIds.has(q.id), `Duplicate or missing CPCT id at ${idx}: ${q.id}`);
  cpctIds.add(q.id);
  assert(['A', 'B', 'C', 'D'].includes(q.correct), `Invalid correct key in ${q.id}: ${q.correct}`);
  const vals = ['A', 'B', 'C', 'D'].map(k => String(q.options[k] || '').trim());
  assert(vals.every(v => v.length > 0), `Empty option in ${q.id}`);
  assert(new Set(vals).size === 4, `Duplicate options in ${q.id}: ${JSON.stringify(vals)}`);
  assert(q.explanation && q.explanation.trim().length > 5, `Missing explanation in ${q.id}`);
});
console.log(`✅ Verified all ${cpctStatic.length} static CPCT questions (0 errors, 0 duplicate options).`);

for (let run = 0; run < 50; run++) {
  cpctCtx._cpctEng.shuffleExamQuestions();
  const active = cpctCtx._cpctQs;
  assert(active.length === 75, `Run ${run}: expected 75 CPCT questions, got ${active.length}`);
  active.forEach((q) => {
    assert(['A', 'B', 'C', 'D'].includes(q.correct), `Run ${run}: invalid correct in ${q.id}`);
    const vals = ['A', 'B', 'C', 'D'].map(k => String(q.options[k] || '').trim());
    assert(vals.every(v => v.length > 0), `Run ${run}: empty option in ${q.id}`);
    assert(new Set(vals).size === 4, `Run ${run}: duplicate option in ${q.id}: ${JSON.stringify(vals)}`);
    assert(q.explanation && q.explanation.trim().length > 5, `Run ${run}: missing explanation in ${q.id}`);
  });
}
console.log('✅ Verified 50 simulated runs of CPCT dynamic + unseen-first engine (75 Qs/run, 0 errors).');

// 2. Verify CBT_EXAM_CATALOG + 20 simulated runs across all categories
const testQCode = fs.readFileSync('js/test-questions.js', 'utf8');
const testCtx = {
  console, Math, Date, JSON, Array, Object, String, Number, Set, Map, parseInt,
  localStorage: makeStorage()
};
vm.createContext(testCtx);
vm.runInContext(testQCode + '\nthis._catalog = CBT_EXAM_CATALOG; this._getExam = getDailyCBTExam;', testCtx);

const catalog = testCtx._catalog;
let totalStaticTestQs = 0;
Object.entries(catalog).forEach(([catKey, exam]) => {
  exam.subjects.forEach(sub => {
    sub.questions.forEach(q => {
      totalStaticTestQs++;
      assert(['A', 'B', 'C', 'D'].includes(q.ans), `Invalid ans in ${catKey}/${q.id}: ${q.ans}`);
      const vals = ['a', 'b', 'c', 'd'].map(k => String(q[k] || '').trim());
      assert(vals.every(v => v.length > 0), `Empty option in ${catKey}/${q.id}`);
      assert(new Set(vals).size === 4, `Duplicate option in ${catKey}/${q.id}: ${JSON.stringify(vals)}`);
      assert(q.exp && q.exp.trim().length > 3, `Missing exp in ${catKey}/${q.id}`);
    });
  });
});
console.log(`✅ Verified all ${totalStaticTestQs} static CBT Exam Catalog questions (0 errors).`);

Object.keys(catalog).forEach(catKey => {
  for (let run = 0; run < 20; run++) {
    const ex = testCtx._getExam(catKey, 0);
    assert(ex.questions.length > 0, `Empty exam for ${catKey}`);
    ex.questions.forEach(q => {
      assert(['A', 'B', 'C', 'D'].includes(q.ans), `${catKey} run ${run}: invalid ans in ${q.id}`);
      const vals = ['a', 'b', 'c', 'd'].map(k => String(q[k] || '').trim());
      assert(vals.every(v => v.length > 0), `${catKey} run ${run}: empty option in ${q.id}`);
      assert(new Set(vals).size === 4, `${catKey} run ${run}: duplicate option in ${q.id}: ${JSON.stringify(vals)}`);
      assert(q.exp && q.exp.trim().length > 3, `${catKey} run ${run}: missing exp in ${q.id}`);
    });
  }
});
console.log(`✅ Verified 20 simulated runs per category across ${Object.keys(catalog).join(', ')} (0 errors).`);
