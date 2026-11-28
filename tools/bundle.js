import { build } from 'esbuild';
import task from './lib/task.js';
import { clientConfig } from './esbuild.config.js';

export default task(async function bundle() {
  await build(clientConfig());
});
