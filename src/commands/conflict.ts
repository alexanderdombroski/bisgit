import chalk from 'chalk';
import { spawnAsync } from '../utils/commands';
import { requireArg } from '../utils/guards';

export async function conflict() {
  const target = requireArg('Error: missing target branch argument');
  const { code, stdout, stderr } = await spawnAsync('git', [
    'merge-tree',
    '--write-tree',
    '--name-only',
    '-z',
    '--',
    'HEAD',
    target,
  ]);

  // Git can report a directory rename conflict even with no markers or unmerged paths.
  if (code === 0) {
    console.info('✅ No conflicts. Safe to merge.');
    return;
  }
  if (code !== 1 || !stdout) {
    throw new Error(stderr?.trim() || 'Could not preview the merge.');
  }

  const [header, messages] = stdout.split('\0\0');
  const [tree, ...paths] = header.split('\0');
  const fields = messages?.split('\0') ?? [];
  const binary = new Set<string>();

  // With -z, each record is a path count, those paths, a stable type and a display message.
  let i = 0;
  while (fields[i]) {
    const count = Number(fields[i++]);
    if (!Number.isInteger(count)) {
      // Git may append free-form advice after the last record.
      console.info(fields[i - 1].trimEnd());
      break;
    }
    const file = fields[i];
    i += count;
    const type = fields[i++];
    const message = fields[i++];
    if (type === 'Auto-merging') continue;
    console.info(message.trimEnd());
    if (type === 'CONFLICT (binary)') binary.add(file);
    if (type === 'CONFLICT (contents)' && !binary.has(file)) {
      await showConflictBlocks(tree, file);
    }
  }

  const summary = paths.length
    ? ` (${paths.length} unmerged path${paths.length === 1 ? '' : 's'})`
    : '';
  console.info(`❌ Conflicts would occur!${summary}`);
}

async function showConflictBlocks(tree: string, file: string) {
  const { code, stdout, stderr } = await spawnAsync('git', ['cat-file', 'blob', `${tree}:${file}`]);
  if (code !== 0) {
    console.warn(stderr?.trim() || `Could not preview ${file}`);
    return;
  }
  let inConflictBlock = false;
  for (const line of stdout?.split(/\r?\n/) ?? []) {
    if (/^<{7,} /.test(line)) {
      inConflictBlock = true;
      console.info(chalk.red(line));
    } else if (inConflictBlock && /^>{7,} /.test(line)) {
      inConflictBlock = false;
      console.info(chalk.green(line));
    } else if (inConflictBlock) {
      console.info(/^={7,}$/.test(line) ? chalk.yellow(line) : line);
    }
  }
}
