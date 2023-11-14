// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import svg from 'rollup-plugin-svg';
import dts from 'rollup-plugin-dts';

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
      '@mui/material',
      '@emotion/react',
      '@emotion/styled',
      '@mui/icons-material',
      '@mui/lab',
      '@mui/material',
      '@mui/x-date-pickers-pro',
      '@mui/x-date-pickers',
      'react',
      'react-dom',
      'react-input-verification-code',
      'styled-components',
      'prop-types',
      'calendar-style-overrides.css',
    ],
    plugins: [svg(), typescript({ tsconfig: './tsconfig.json' })],
  },
  {
    input: './dist/dts/index.d.ts',
    output: [{ file: 'dist/src/index.d.ts', format: 'es' }],
    plugins: [dts()],
  },
];
