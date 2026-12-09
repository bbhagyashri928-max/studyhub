import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'vite';

describe('Unit 3 Control Flow Curriculum Integrity', () => {
  let viteServer;
  let cUnit3;
  let cUnit3Quiz;
  let cUnit3CustomStages;

  before(async () => {
    viteServer = await createServer({
      root: path.resolve(process.cwd()),
      logLevel: 'silent',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });

    const unitMod = await viteServer.ssrLoadModule('/src/courses/c/units/unit3/index.ts');
    const stagesMod = await viteServer.ssrLoadModule('/src/services/cUnit3Stages.ts');

    cUnit3 = unitMod.cUnit3;
    cUnit3Quiz = unitMod.cUnit3Quiz;
    cUnit3CustomStages = stagesMod.cUnit3CustomStages;
  });

  after(async () => {
    if (viteServer) {
      await viteServer.close();
    }
  });

  it('defines all 5 Unit 3 topics and comprehensive 10-question Unit 3 quiz', () => {
    assert.equal(cUnit3.id, 'c-unit-3');
    assert.equal(cUnit3.topics.length, 5);
    assert.deepEqual(
      cUnit3.topics.map((t) => t.id),
      ['c-u3-t1', 'c-u3-t2', 'c-u3-t3', 'c-u3-t4', 'c-u3-t5']
    );
    assert.ok(Array.isArray(cUnit3Quiz.questions) && cUnit3Quiz.questions.length >= 10);
  });

  it('defines 30 sequential stages (6 stages inside each of the 5 Unit 3 topics)', () => {
    assert.equal(cUnit3CustomStages.length, 30);

    for (const topic of cUnit3.topics) {
      const stages = cUnit3CustomStages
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

  it('every Unit 3 stage satisfies unified scrolling page schema, Easy/Medium/Difficult questions, and clean text', () => {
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

    for (const stage of cUnit3CustomStages) {
      assert.equal(stage.courseId, 'c');
      assert.equal(stage.unitId, 'c-unit-3');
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

      if (stage.id === 'c-u3-t1-s1') {
        assert.ok(!c.codeSnippet && !c.codingLab, 'c-u3-t1-s1 pure conceptual stage must omit codeSnippet and codingLab');
      } else {
        assert.ok(c.codeSnippet && c.codingLab, `${stage.id} should include codeSnippet and codingLab`);
        assert.ok((c.codingLab.validationKeywords?.length || 0) >= 1, `${stage.id} codingLab needs validationKeywords`);
      }
    }
  });

  it('covers all key FCP Unit-III PDF concepts across the 30 stages', () => {
    const corpus = JSON.stringify(cUnit3CustomStages);
    const requiredConcepts = [
      'if-else',
      'switch',
      'do-while',
      'break',
      'continue',
      'goto',
      'Fibonacci',
      'Armstrong',
      'Palindrome',
      'Prime',
      'Pyramid',
    ];

    for (const term of requiredConcepts) {
      assert.ok(corpus.includes(term), `Unit 3 stages missing required FCP Unit-III concept: ${term}`);
    }
  });
});
