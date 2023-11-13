// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import svg from 'rollup-plugin-svg';
import dts from 'rollup-plugin-dts';
import resolve from '@rollup/plugin-node-resolve';

// eslint-disable-next-line no-undef, @typescript-eslint/no-var-requires
const fs = require('fs');
// eslint-disable-next-line no-undef, @typescript-eslint/no-var-requires
const path = require('path');
// eslint-disable-next-line no-undef, @typescript-eslint/no-var-requires
const { promisify } = require('util');

const readdir = promisify(fs.readdir);

async function getComponentDirectories(srcPath) {
  const dirents = await readdir(srcPath, { withFileTypes: true });
  return dirents
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);
}

function generateRollupConfig(componentName) {
  return {
    input: path.resolve(`./src/componentes/${componentName}/index.tsx`),
    output: {
      file: path.resolve(`./dist/${componentName}.js`),
      format: 'es',
      exports: 'named',
    },
    external: [resolve()],
    plugins: [svg(), typescript({ tsconfig: './tsconfig.json' })],
  };
}

async function generateRollupConfigs() {
  const srcPath = './src/componentes';
  const componentDirectories = await getComponentDirectories(srcPath);
  console.log('componentDirectories', componentDirectories);
  const rollupConfigs = componentDirectories.map(generateRollupConfig);

  return [
    ...rollupConfigs,
    {
      input: './dist/dts/index.d.ts',
      output: [{ file: 'dist/index.d.ts', format: 'es' }],
      plugins: [dts()],
    },
  ];
}

export default generateRollupConfigs();
