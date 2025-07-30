const { smart } = require('webpack-merge');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const baseWebpackConfig = require('./webpack.base');

module.exports = smart(baseWebpackConfig, {
    output: {
        filename: 'js/plugin.js',
        path: path.resolve(__dirname, '../../main/resources/com/finebi/plugin/web')
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: 'css/plugin.css'
        }),
        new OptimizeCSSAssetsPlugin({})
    ],
});
