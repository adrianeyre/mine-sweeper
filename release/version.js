// A semantic-release plugin that writes the next version into package.json.
//
// It replaces @semantic-release/npm, whose prepare step runs `npm version`:
// package.json names pnpm in `devEngines.packageManager`, so npm refuses to
// run there (EBADDEVENGINES). Nothing is published to npm, so writing the
// version is all that step did. pnpm keeps package.json at two spaces with a
// trailing newline, and so does this.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function prepare(_pluginConfig, { cwd, nextRelease, logger }) {
	const file = resolve(cwd, 'package.json');
	const pkg = JSON.parse(await readFile(file, 'utf8'));
	pkg.version = nextRelease.version;
	await writeFile(file, `${JSON.stringify(pkg, null, 2)}\n`);
	logger.log('Wrote version %s to %s', nextRelease.version, file);
}
