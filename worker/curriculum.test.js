import {test} from 'node:test';
import assert from 'node:assert/strict';
import {extraLessons,extraPoints,extraQuestions} from './curriculum.js';

test('new units provide lesson notes, two knowledge points and three usable HTTPS resource kinds',()=>{
  assert.deepEqual(Object.keys(extraPoints),Object.keys(extraLessons));
  assert.equal(Object.keys(extraLessons).length,4);
  const ids=new Set();
  for(const [id,lesson] of Object.entries(extraLessons)){
    for(const field of ['title','source','intro','example','practice']) assert.ok(lesson[field]?.trim(),id);
    assert.equal(new URL(lesson.url).protocol,'https:');
    assert.equal(extraPoints[id].length,2);
    for(const point of extraPoints[id]){
      assert.ok(!ids.has(point.id),point.id);
      ids.add(point.id);
      for(const field of ['title','summary','example','prompt']) assert.ok(point[field]?.trim(),point.id);
      assert.deepEqual(Object.keys(point.resources),['video','wiki','book']);
      for(const resource of Object.values(point.resources)){
        assert.ok(resource.title.trim());
        assert.equal(new URL(resource.url).protocol,'https:');
      }
    }
  }
});

test('question banks have unique prompts, valid answer keys and explanations',()=>{
  assert.deepEqual(Object.keys(extraQuestions),['req','uml','model','sql','web','api','test','auth']);
  assert.ok(Object.values(extraQuestions).every(questions=>questions.length===2));
  assert.ok(Object.values(extraLessons).every(lesson=>lesson.quiz.length===6));
  const prompts=new Set();
  const questions=[...Object.values(extraQuestions).flat(),...Object.values(extraLessons).flatMap(lesson=>lesson.quiz)];
  for(const question of questions){
    assert.ok(question.text.trim());
    assert.ok(!prompts.has(question.text),question.text);
    prompts.add(question.text);
    assert.equal(new Set(question.options).size,3);
    assert.match(question.correct,/^[0-2]$/);
    assert.ok(question.options[Number(question.correct)]?.trim());
    assert.ok(question.why.trim());
  }
});
