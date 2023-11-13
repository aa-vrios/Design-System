const path = require('path');
const fs = require('fs');

// Directorio que contiene tus componentes
const componentsDir = path.resolve(__dirname, 'src/componentes');

// Obtén una lista de los directorios dentro del directorio de componentes
const componentDirectories = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => dirent.name);

// Construye la configuración de entrada para cada componente
const entry = {};
componentDirectories.forEach((component) => {
  entry[component] = `./src/componentes/${component}/index.tsx`;
});

module.exports = {
  entry,
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
    libraryTarget: 'commonjs2',
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
  module: {
    rules: [
      {
        test: /\.svg$/,
        use: 'svg-loader',
      },
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: true, // Ignora los errores de TypeScript
          },
        },
      },
    ],
  },
};
