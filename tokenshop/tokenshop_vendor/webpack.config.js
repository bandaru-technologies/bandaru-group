const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: path.resolve(__dirname, 'web/index.web.js'),
  output: {
    path: path.resolve(__dirname, 'web-dist'),
    filename: 'bundle.js',
  },
  resolve: {
    // Point react-native imports (used by react-native-safe-area-context,
    // our own components, etc.) at the web-compatible implementation.
    alias: {
      'react-native$': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules\/(?!(react-native-web|react-native-safe-area-context)\/)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['module:@react-native/babel-preset', '@babel/preset-typescript'],
          },
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'web/index.html'),
    }),
  ],
  devServer: {
    static: path.resolve(__dirname, 'web-dist'),
    port: 3000,
    open: false,
    hot: true,
  },
};
