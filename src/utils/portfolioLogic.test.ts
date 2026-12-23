import test from 'node:test';
import assert from 'node:assert/strict';
import {PROJECTS} from '../data/portfolio';
import {
  executeCliCommand,
  getMatchingProjectIds,
  getTechProjectCounts,
} from './portfolioLogic';

test('getMatchingProjectIds returns all projects when activeTech is null', () => {
  const matched = getMatchingProjectIds(PROJECTS, null);
  assert.equal(matched.size, PROJECTS.length);
});

test('getMatchingProjectIds filters correctly by technology (case-insensitive)', () => {
  const wgslMatches = getMatchingProjectIds(PROJECTS, 'WGSL');
  assert.deepEqual([...wgslMatches], ['kore']);

  const rustMatches = getMatchingProjectIds(PROJECTS, 'rust');
  assert.deepEqual([...rustMatches], ['lumen', 'disk-map', 'kore']);

  const reactMatches = getMatchingProjectIds(PROJECTS, 'React');
  assert.deepEqual([...reactMatches], ['devboard', 'studioflow']);
});

test('getTechProjectCounts counts occurrences across featured and archived projects', () => {
  const counts = getTechProjectCounts(PROJECTS);
  assert.equal(counts.rust, 3);
  assert.equal(counts.sqlite, 2);
  assert.equal(counts.wgsl, 1);
  assert.equal(counts.react, 2);
  assert.equal(counts.typescript, 2);
  assert.equal(counts.tailwind, 2);
  assert.equal(counts.docker, undefined);
});

test('executeCliCommand handles help, clear, telegram, github, email, and unknown commands', () => {
  const helpRes = executeCliCommand('/help');
  assert.equal(helpRes.action, 'append');
  assert.ok(helpRes.lines.some((l) => l.text.includes('telegram')));

  const tgRes = executeCliCommand('tg');
  assert.equal(tgRes.action, 'append');
  assert.equal(
    tgRes.lines.find((l) => l.kind === 'link')?.href,
    'https://t.me/tyffan1',
  );

  const ghRes = executeCliCommand('github');
  assert.equal(
    ghRes.lines.find((l) => l.kind === 'link')?.href,
    'https://github.com/tyffan1',
  );

  const clearRes = executeCliCommand('clear');
  assert.equal(clearRes.action, 'clear');
  assert.equal(clearRes.lines.length, 0);

  const scrollRes = executeCliCommand('projects');
  assert.equal(scrollRes.action, 'scroll');
  assert.equal(scrollRes.scrollTarget, 'projects');

  const unknownRes = executeCliCommand('foobar');
  assert.equal(unknownRes.action, 'append');
  assert.equal(unknownRes.lines[1]?.kind, 'error');
});
