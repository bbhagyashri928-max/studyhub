import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'vite';

describe('Unit 4 Arrays & Strings Curriculum Integrity', () => {
  let viteServer;
  let cUnit4;
  let cUnit4Quiz;
  let cUnit4CustomStages;

  before(async () => {
    viteServer = await createServer({
      root: path.resolve(process.cwd()),
      logLevel: 'silent',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });

    const unitMod = await viteServer.ssrLoadModule('/src/courses/c/units/unit4/index.ts');
    const stagesMod = await viteServer.ssrLoadModule('/src/services/cUnit4Stages.ts');

    cUnit4 = unitMod.cUnit4;
    cUnit4Quiz = unitMod.cUnit4Quiz;
    cUnit4CustomStages = stagesMod.cUnit4CustomStages;
  });

  after(async () => {
    if (viteServer) {
      await viteServer.close();
    }
  });

  it('defines all 5 Unit 4 topics and comprehensive 10-question Unit 4 quiz', () => {
    assert.equal(cUnit4.id, 'c-unit-4');
    assert.equal(cUnit4.topics.length, 5);
    assert.deepEqual(
      cUnit4.topics.map((t) => t.id),
      ['c-u4-t1', 'c-u4-t2', 'c-u4-t3', 'c-u4-t4', 'c-u4-t5']
    );
    assert.ok(Array.isArray(cUnit4Quiz.questions) && cUnit4Quiz.questions.length >= 10);
  });

  it('defines 30 sequential stages (6 stages inside each of the 5 Unit 4 topics)', () => {
    assert.equal(cUnit4CustomStages.length, 30);

    for (const topic of cUnit4.topics) {
      const stages = cUnit4CustomStages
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

  it('every Unit 4 stage satisfies unified scrolling page schema, Easy/Medium/Difficult questions, and clean text', () => {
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

    for (const stage of cUnit4CustomStages) {
      assert.equal(stage.courseId, 'c', `${stage.id} courseId should be c`);
      assert.equal(stage.unitId, 'c-unit-4', `${stage.id} unitId should be c-unit-4`);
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

      if (stage.id === 'c-u4-t1-s1') {
        assert.ok(!c.codeSnippet && !c.codingLab, 'c-u4-t1-s1 pure conceptual stage must omit codeSnippet and codingLab');
      } else {
        assert.ok(c.codeSnippet && c.codingLab, `${stage.id} should include codeSnippet and codingLab`);
        assert.ok((c.codingLab.validationKeywords?.length || 0) >= 1, `${stage.id} codingLab needs validationKeywords`);
      }
    }
  });

  it('covers all key FCP Unit-IV PDF concepts across the 30 stages', () => {
    const corpus = JSON.stringify(cUnit4CustomStages);
    const requiredConcepts = [
      '0-based',
      'Matrix',
      'Transpose',
      '\\0',
      'fgets',
      'strlen',
      'strcpy',
      'strcat',
      'strcmp',
      'Palindrome',
      'Linear Search',
      'Binary Search',
      'Bubble Sort',
      'Selection Sort',
    ];

    for (const term of requiredConcepts) {
      assert.ok(corpus.includes(term), `Unit 4 stages missing required FCP Unit-IV concept: ${term}`);
    }
  });
});
