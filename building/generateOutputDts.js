import fs from 'fs';

const componentesPath = './components/dts/componentes';

const generateOutputDts = (dts) =>
  fs
    .readdirSync(componentesPath)
    .filter((dir) => fs.statSync(`${componentesPath}/${dir}`).isDirectory())
    .map((dir) => ({
      input: `${componentesPath}/${dir}/index.d.ts`,
      output: [{ file: `components/${dir}/index.d.ts`, format: 'es' }],
      plugins: [dts],
    }));

export default generateOutputDts;
