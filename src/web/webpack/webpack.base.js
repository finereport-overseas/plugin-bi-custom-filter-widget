const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const dirs = require('./dirs');
const autoprefixer = require('autoprefixer');
const fs = require('fs');

let lessVariables = {};

if (process.env.LESS_CONFIG_PATH) {
    const lessConfigPath = path.isAbsolute(process.env.LESS_CONFIG_PATH)
        ? process.env.LESS_CONFIG_PATH
        : path.resolve(__dirname, '../', process.env.LESS_CONFIG_PATH);

    lessVariables = fs.existsSync(lessConfigPath)
        ? require(lessConfigPath) || {}
        : {};
}

module.exports = {
    entry: ['./src/index.tsx'],
    resolve: {
        mainFields: ['module', 'main'],
        extensions: ['.ts', '.tsx', '.js'],
        alias: {
            src: dirs.SRC,
            '@core': dirs.CORE,
            less: dirs.LESS,
        }
    },
    module: {
        rules: [
            {
                test: /\.(ts)x?$/,
                include: [dirs.SRC],
                use: [{
                    loader: 'babel-loader',
                    options: {
                        configFile: dirs.BABEL_CONFIG
                    }
                }, {
                    loader: 'source-map-loader',
                }]
            },
            {
                test: /\.(css|less)$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            url: false
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [autoprefixer],
                            },
                        }
                    },
                    {
                        loader: 'less-loader',
                        options: {
                            lessOptions: {
                                relativeUrls: false,
                                modifyVars: lessVariables
                            }
                        }
                    }
                ]
            },
        ]
    },
};
