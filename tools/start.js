import browserSync from 'browser-sync';
import { context } from 'esbuild';
import task from './lib/task.js';
import { isMain } from './lib/paths.js';
import clean from './clean.js';
import copy from './copy.js';
import { clientConfig, serverConfig } from './esbuild.config.js';
import { renderHtml } from './render.js';

const start = task(async function start() {
  await clean();
  await copy();

  const bs = browserSync.create();
  let ready = false;
  let timer = null;

  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        await renderHtml();
        if (ready) bs.reload();
      } catch (err) {
        console.error(err);
      }
    }, 100);
  };

  const client = await context(clientConfig({ onEnd: rebuild }));
  const server = await context(serverConfig({ onEnd: rebuild }));

  await client.rebuild();
  await server.rebuild();
  await renderHtml();

  bs.init({
    server: {
      baseDir: 'build',
      serveStaticOptions: { extensions: ['html'] },
    },
    notify: false,
    open: false,
    logLevel: 'info',
  });
  ready = true;

  await client.watch();
  await server.watch();
});

export default start;

if (isMain(import.meta.url)) {
  start().catch(err => {
    console.error(err);
    process.exitCode = 1;
  });
}
