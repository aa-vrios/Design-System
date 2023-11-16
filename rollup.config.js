// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import svg from 'rollup-plugin-svg';
import dts from 'rollup-plugin-dts';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
export default [
  {
    input: './src/index.ts',
    output: {
      sourcemap: true,
      dir: './dist',
      format: 'cjs',
      preserveModules: true,
    },
    external: [
      '@emotion/react',
      '@emotion/styled',
      '@mui/icons-material',
      '@mui/lab',
      '@mui/material',
      'dayjs',
      'styled-components',
      'date-fns',
    ],
    plugins: [
      terser(),
      svg(),
      typescript({ tsconfig: './tsconfig.json' }, resolve(), commonjs()),
    ],
  },
  {
    input: './dist/dts/index.d.ts',
    output: [{ file: 'dist/src/index.d.ts', format: 'es' }],
    plugins: [dts()],
  },
];
