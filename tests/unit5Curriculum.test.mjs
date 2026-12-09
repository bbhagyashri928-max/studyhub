import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'vite';

describe('Unit 5 Structures Curriculum Integrity', () => {
  let viteServer;
  let cUnit5;
  let cUnit5Quiz;
  let cUnit5CustomStages;

  before(async () => {
    viteServer = await createServer({
      root: path.resolve(process.cwd()),
      logLevel: 'silent',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });

    const unitMod = await viteServer.ssrLoadModule('/src/courses/c/units/unit5/index.ts');
    const stagesMod = await viteServer.ssrLoadModule('/src/services/cUnit5Stages.ts');

    cUnit5 = unitMod.cUnit5;
    cUnit5Quiz = unitMod.cUnit5Quiz;
    cUnit5CustomStages = stagesMod.cUnit5CustomStages;
  });

  after(async () => {
    if (viteServer) {
      await viteServer.close();
    }
  });

  it('defines all 5 Unit 5 topics and comprehensive 10-question Unit 5 quiz', () => {
    assert.equal(cUnit5.id, 'c-unit-5');
    assert.equal(cUnit5.topics.length, 5);
    assert.deepEqual(
      cUnit5.topics.map((t) => t.id),
      ['c-u5-t1', 'c-u5-t2', 'c-u5-t3', 'c-u5-t4', 'c-u5-t5']
    );
    assert.ok(Array.isArray(cUnit5Quiz.questions) && cUnit5Quiz.questions.length >= 10);
  });

  it('defines 30 sequential stages (6 stages inside each of the 5 Unit 5 topics)', () => {
    assert.equal(cUnit5CustomStages.length, 30);

    for (const topic of cUnit5.topics) {
      const stages = cUnit5CustomStages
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

  it('every Unit 5 stage satisfies unified scrolling page schema, Easy/Medium/Difficult questions, and clean text', () => {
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

    for (const stage of cUnit5CustomStages) {
      assert.equal(stage.courseId, 'c', `${stage.id} courseId should be c`);
      assert.equal(stage.unitId, 'c-unit-5', `${stage.id} unitId should be c-unit-5`);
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

      if (stage.id === 'c-u5-t1-s1') {
        assert.ok(!c.codeSnippet && !c.codingLab, 'c-u5-t1-s1 pure conceptual stage must omit codeSnippet and codingLab');
      } else {
        assert.ok(c.codeSnippet && c.codingLab, `${stage.id} should include codeSnippet and codingLab`);
        assert.ok((c.codingLab.validationKeywords?.length || 0) >= 1, `${stage.id} codingLab needs validationKeywords`);
      }
    }
  });

  it('covers all key Unit-5 STRUCTURES PDF concepts across the 30 stages', () => {
    const corpus = JSON.stringify(cUnit5CustomStages);
    const requiredConcepts = [
      'book_bank',
      'typedef',
      'complex',
      'personal',
      'st_record',
      'strcpy',
      'dot operator',
      'M.L.Goel',
      'partial initialization',
      'Array of Structures',
    ];

    for (const term of requiredConcepts) {
      assert.ok(
        corpus.toLowerCase().includes(term.toLowerCase()),
        `Unit 5 stages missing required Unit-5 PDF concept: ${term}`
      );
    }
  });
});
