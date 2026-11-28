//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { mkdir, rm } from 'node:fs/promises';
import task from './lib/task.js';
import { buildDir } from './lib/paths.js';

export default task(async function clean() {
  await rm(buildDir, { recursive: true, force: true });
  await mkdir(buildDir);
});
