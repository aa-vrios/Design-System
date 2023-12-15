// rollup.config.js
import typescript from '@rollup/plugin-typescript';
import svg from 'rollup-plugin-svg';
import dts from 'rollup-plugin-dts';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import PeerDepsExternalPlugin from 'rollup-plugin-peer-deps-external';
import generateInputsComponents from './building/generateInputsComponents';
import generateOutputDts from './building/generateOutputDts';

export default [
  {
    input: { index: './src/componentes/index.ts', ...generateInputsComponents },
    output: {
      format: 'cjs',
      dir: 'components',
      sorceMap: true,
    },
    preserveModule: true,
    plugins: [
      terser(),
      svg(),
      resolve(),
      PeerDepsExternalPlugin(),
      commonjs(),
      typescript({ tsconfig: './tsconfig.json' }),
    ],
    external: [
      '@emotion/react',
      '@emotion/styled',
      '@mui/icons-material',
      '@mui/lab',
      'dayjs',
      'styled-components',
      'date-fns',
    ],
  },
  {
    input: './components/dts/componentes/index.d.ts',
    output: [{ file: 'components/index.d.ts', format: 'es' }],
    plugins: [dts()],
  },
  ...generateOutputDts(dts()),
];
