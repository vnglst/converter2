
import { dirname, join } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { glob } from 'glob';
import { build } from 'esbuild';
import task from './lib/task.js';
import { buildDir, pagesDir } from './lib/paths.js';
import { DEBUG, serverConfig } from './esbuild.config.js';

const serverBundle = join(buildDir, 'app.node.cjs');
const require = createRequire(import.meta.url);

function getPages() {
  return glob('**/*.js', { cwd: pagesDir }).then(files => files.map(file => {
    let path = '/' + file.substr(0, file.lastIndexOf('.'));
    if (path === '/index') {
      path = '/';
    } else if (path.endsWith('/index')) {
      path = path.substr(0, path.lastIndexOf('/index'));
    }
    return { path, file };
  }));
}

// Renders every page into build/ from the latest server bundle.
export async function renderHtml() {
  delete require.cache[require.resolve(serverBundle)];
  const { app, renderDocument } = require(serverBundle);
  const pages = await getPages();
  for (const page of pages) {
    await app.route(page.path, async (component) => {
      const file = join(buildDir, page.file.replace(/\.js$/, '.html'));
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, renderDocument(component, DEBUG));
    });
  }
}

export default task(async function render() {
  await build(serverConfig());
  await renderHtml();
});
