import path from 'node:path';
import * as sass from 'sass';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import { buildDir, rootDir } from './lib/paths.js';

export const DEBUG = !process.argv.includes('release');

// Compiles .scss imports (PreCSS replacement) and applies the same
// autoprefixing the old PostCSS pipeline did.
const sassPlugin = {
  name: 'sass',
  setup(build) {
    build.onLoad({ filter: /\.scss$/ }, async (args) => {
      const { css } = await sass.compileAsync(args.path, { style: 'expanded' });
      const result = await postcss([autoprefixer]).process(css, { from: args.path });
      return {
        contents: result.css,
        loader: 'css',
        resolveDir: path.dirname(args.path),
      };
    });
  },
};

const assetLoaders = {
  '.js': 'jsx',
  '.png': 'dataurl',
  '.jpg': 'dataurl',
  '.jpeg': 'dataurl',
  '.gif': 'dataurl',
  '.svg': 'dataurl',
  '.woff': 'file',
  '.woff2': 'file',
  '.eot': 'file',
  '.ttf': 'file',
  '.wav': 'file',
  '.mp3': 'file',
  '.txt': 'text',
};

const onEndPlugin = (onEnd) => ({
  name: 'on-end',
  setup(build) {
    build.onEnd((result) => onEnd(result));
  },
});

const shared = {
  bundle: true,
  jsx: 'automatic',
  jsxDev: DEBUG,
  define: {
    'process.env.NODE_ENV': JSON.stringify(DEBUG ? 'development' : 'production'),
  },
  logLevel: 'info',
};

export function clientConfig({ onEnd } = {}) {
  return {
    ...shared,
    entryPoints: [path.join(rootDir, 'app.js')],
    outdir: buildDir,
    entryNames: '[name]',
    assetNames: '[name]-[hash]',
    platform: 'browser',
    format: 'iife',
    target: ['es2020'],
    minify: !DEBUG,
    sourcemap: DEBUG ? 'inline' : false,
    loader: assetLoaders,
    plugins: [sassPlugin, ...(onEnd ? [onEndPlugin(onEnd)] : [])],
  };
}

export function serverConfig({ onEnd } = {}) {
  return {
    ...shared,
    entryPoints: [path.join(rootDir, 'tools/server-entry.js')],
    outfile: path.join(buildDir, 'app.node.cjs'),
    platform: 'node',
    format: 'cjs',
    target: ['node22'],
    packages: 'external',
    loader: { ...assetLoaders, '.scss': 'empty' },
    plugins: onEnd ? [onEndPlugin(onEnd)] : [],
  };
}
