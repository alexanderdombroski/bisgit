import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../dist/main.js', import.meta.url));

test('conflict previews directory renames even without conflict markers', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'bisgit-conflict-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const env = {
    ...process.env,
    GIT_CONFIG_GLOBAL: join(cwd, 'unused.gitconfig'),
    GIT_CONFIG_NOSYSTEM: '1',
    LC_ALL: 'C',
    NO_COLOR: '1',
  };
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE']) delete env[key];
  const options = { cwd, encoding: 'utf8', env };
  const git = (...args) => execFileSync('git', args, options);
  const preview = (ref) => execFileSync(process.execPath, [cli, 'conflict', ref], options);
  const write = (path, text) => writeFileSync(join(cwd, path), text);

  git('init', '-q', '-b', 'main');
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'merge.directoryRenames', 'conflict');
  mkdirSync(join(cwd, 'old'));
  write('old/keep.txt', 'keep\n');
  write('shared.txt', 'base\n');
  git('add', '.');
  git('commit', '-qm', 'base');

  git('switch', '-qc', 'topic');
  write('old/new file.txt', 'new\n');
  git('add', '.');
  git('commit', '-qm', 'add a file');
  git('switch', '-q', 'main');
  git('mv', 'old', 'renamed');
  git('commit', '-qm', 'rename the directory');

  assert.match(preview('HEAD'), /Safe to merge/);
  const output = preview('topic');
  assert.doesNotMatch(output, /Safe to merge/);
  assert.match(output, /CONFLICT \(file location\)/);
  assert.match(output, /renamed\/new file\.txt/);
  assert.equal(git('status', '--porcelain'), '');

  git('switch', '-q', 'topic');
  write('shared.txt', 'theirs\n');
  git('commit', '-qam', 'edit on topic');
  git('switch', '-q', 'main');
  write('shared.txt', 'ours\n');
  git('commit', '-qam', 'edit on main');
  const mixed = preview('topic');
  assert.match(mixed, /CONFLICT \(file location\)/);
  assert.match(mixed, /<<<<<<<[\s\S]*ours[\s\S]*=======[\s\S]*theirs[\s\S]*>>>>>>>/);

  const invalid = spawnSync(process.execPath, [cli, 'conflict', 'missing-branch'], options);
  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /missing-branch/);
  assert.doesNotMatch(invalid.stdout, /Safe to merge/);
});
