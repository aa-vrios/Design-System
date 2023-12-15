import fs from 'fs';

const COMPONENTS_INPUT_PAH = './src/componentes';

const generateInputsComponents = fs
  .readdirSync(COMPONENTS_INPUT_PAH)
  .filter((dir) => fs.statSync(`${COMPONENTS_INPUT_PAH}/${dir}`).isDirectory())
  .reduce(
    (currentVal, dir) => ({
      ...currentVal,
      [`${dir}/index`]: `${COMPONENTS_INPUT_PAH}/${dir}/index.tsx`,
    }),
    {},
  );

export default generateInputsComponents;
