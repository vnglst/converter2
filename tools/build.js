import task from './lib/task.js';
import { isMain } from './lib/paths.js';
import clean from './clean.js';
import copy from './copy.js';
import bundle from './bundle.js';
import render from './render.js';

const build = task(async function build() {
  await clean();
  await copy();
  await bundle();
  await render();
});

export default build;

if (isMain(import.meta.url)) {
  build().catch(err => {
    console.error(err);
    process.exitCode = 1;
  });
}
