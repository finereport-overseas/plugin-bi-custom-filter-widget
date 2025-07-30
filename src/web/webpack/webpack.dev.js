const { smart } = require('webpack-merge');
const path = require('path');
const baseWebpackConfig = require('./webpack.base');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = smart(baseWebpackConfig, {
    devtool: 'eval-source-map',
    output: {
        filename: 'usercenter.dev.js',
        path: path.resolve(__dirname, '../dist'),
    },
    devServer: {
        client: {
            logging: 'error',
            overlay: {
                errors: true,
                warnings: false,
            },
        },
        port: 6666,
        hot: false,
        liveReload: false,
        devMiddleware: {
            writeToDisk: true,
        },
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: 'usercenter.dev.css',
        }),
    ],
});
