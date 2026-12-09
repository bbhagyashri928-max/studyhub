import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'vite';

describe('Unit 2 Operators & Expressions Curriculum Integrity', () => {
  let viteServer;
  let cUnit2;
  let cUnit2Quiz;
  let cUnit2CustomStages;

  before(async () => {
    viteServer = await createServer({
      root: path.resolve(process.cwd()),
      logLevel: 'silent',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });

    const unitMod = await viteServer.ssrLoadModule('/src/courses/c/units/unit2/index.ts');
    const stagesMod = await viteServer.ssrLoadModule('/src/services/cUnit2Stages.ts');

    cUnit2 = unitMod.cUnit2;
    cUnit2Quiz = unitMod.cUnit2Quiz;
    cUnit2CustomStages = stagesMod.cUnit2CustomStages;
  });

  after(async () => {
    if (viteServer) {
      await viteServer.close();
    }
  });

  it('defines all 5 Unit 2 topics and comprehensive 10-question Unit 2 quiz', () => {
    assert.equal(cUnit2.id, 'c-unit-2');
    assert.equal(cUnit2.topics.length, 5);
    assert.deepEqual(
      cUnit2.topics.map((t) => t.id),
      ['c-u2-t1', 'c-u2-t2', 'c-u2-t3', 'c-u2-t4', 'c-u2-t5']
    );
    assert.ok(Array.isArray(cUnit2Quiz.questions) && cUnit2Quiz.questions.length >= 10);
  });

  it('defines 30 sequential stages (6 stages inside each of the 5 Unit 2 topics)', () => {
    assert.equal(cUnit2CustomStages.length, 30);

    for (const topic of cUnit2.topics) {
      const stages = cUnit2CustomStages
        .filter((s) => s.topicId === topic.id)
        .sort((a, b) => a.stageNumber - b.stageNumber);

      assert.equal(stages.length, 6, `Expected 6 stages in ${topic.id}`);
      assert.deepEqual(
        stages.map((s) => s.stageNumber),
        [1, 2, 3, 4, 5, 6],
        `Stage numbers must be 1..6 for ${topic.id}`
      );
    }
  });

  it('every Unit 2 stage satisfies unified scrolling page schema, Easy/Medium/Difficult questions, and clean text', () => {
    const allowedGameTypes = new Set([
      'sequence',
      'flowchart-builder',
      'timeline',
      'matching',
      'memory-cards',
      'classify',
      'mistake-finder',
      'predict-output',
    ]);

    for (const stage of cUnit2CustomStages) {
      assert.equal(stage.courseId, 'c');
      assert.equal(stage.unitId, 'c-unit-2');
      assert.ok(stage.title && stage.title.length > 2, `${stage.id} needs title`);
      assert.ok((stage.passingScorePercent ?? 60) >= 50, `${stage.id} passingScorePercent invalid`);

      const c = stage.content;
      assert.ok(c.storyIntro?.title && c.storyIntro?.scenario && c.storyIntro?.missionGoal, `${stage.id} missing storyIntro`);
      assert.ok(c.textbookNotes?.definition && (c.textbookNotes?.keyPoints?.length || 0) >= 2, `${stage.id} missing textbookNotes`);
      assert.ok(c.visualDemo?.title && (c.visualDemo?.steps?.length || 0) >= 2, `${stage.id} missing visualDemo`);
      assert.ok(c.gameConfig && allowedGameTypes.has(c.gameConfig.mode), `${stage.id} invalid gameConfig`);
      assert.ok(!c.explanation.includes('$$'), `${stage.id} explanation should not contain raw LaTeX delimiters`);

      assert.ok(Array.isArray(c.practiceQuestions) && c.practiceQuestions.length >= 3, `${stage.id} needs >=3 practiceQuestions`);
      const diffs = new Set(c.practiceQuestions.map((q) => q.difficulty));
      assert.ok(diffs.has('Easy') && diffs.has('Medium') && diffs.has('Difficult'), `${stage.id} needs Easy/Medium/Difficult questions`);
      for (const pq of c.practiceQuestions) {
        assert.ok(pq.hint && pq.explanation, `${stage.id} practice ${pq.id} needs hint + explanation`);
        assert.ok(pq.correctIndex >= 0 && pq.correctIndex < pq.options.length, `${stage.id} practice ${pq.id} invalid correctIndex`);
      }

      if (stage.id === 'c-u2-t1-s1') {
        assert.ok(!c.codeSnippet && !c.codingLab, 'c-u2-t1-s1 pure conceptual stage must omit codeSnippet and codingLab');
      } else {
        assert.ok(c.codeSnippet && c.codingLab, `${stage.id} should include codeSnippet and codingLab`);
        assert.ok((c.codingLab.validationKeywords?.length || 0) >= 1, `${stage.id} codingLab needs validationKeywords`);
      }
    }
  });

  it('covers all key FCP Unit-II PDF concepts across the 30 stages', () => {
    const corpus = JSON.stringify(cUnit2CustomStages);
    const requiredConcepts = [
      'sizeof',
      'Comma',
      '? :',
      'Bitwise',
      "PUMA'S REBL TAC",
      '<math.h>',
      'quadratic',
      'Postfix',
      'Ternary',
    ];

    for (const term of requiredConcepts) {
      assert.ok(corpus.includes(term), `Unit 2 stages missing required FCP Unit-II concept: ${term}`);
    }
  });
});
