// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import svg from 'rollup-plugin-svg';

export default {
  input: './src/index.ts',
  output: {
    sourcemap: true,
    dir: './dist',
    format: 'cjs',
  },
  external: [
    '@mui/material',
    '@emotion/react',
    '@emotion/styled',
    '@mui/icons-material',
    '@mui/lab',
    '@mui/material',
    'react',
    'react-dom',
    'react-input-verification-code',
    'styled-components',
    'prop-types',
  ],
  plugins: [svg(), typescript({ tsconfig: './tsconfig.json' })],
};
