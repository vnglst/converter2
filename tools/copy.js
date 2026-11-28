//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { cp } from 'node:fs/promises';
import task from './lib/task.js';
import { buildDir, staticDir } from './lib/paths.js';

/**
 * Copies static files such as robots.txt, favicon.ico to the
 * output (build) folder.
 */
export default task(async function copy() {
  await cp(staticDir, buildDir, { recursive: true });
});
