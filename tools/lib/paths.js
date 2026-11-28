import { fileURLToPath, pathToFileURL } from 'node:url';

export const rootDir = fileURLToPath(new URL('../..', import.meta.url));
export const buildDir = fileURLToPath(new URL('../../build', import.meta.url));
export const pagesDir = fileURLToPath(new URL('../../pages', import.meta.url));
export const staticDir = fileURLToPath(new URL('../../static', import.meta.url));

// True when the calling module is the script passed to `node`.
export const isMain = (metaUrl) => (
  Boolean(process.argv[1]) && metaUrl === pathToFileURL(process.argv[1]).href
);
