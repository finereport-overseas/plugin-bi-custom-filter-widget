module.exports = function (api) {
    const { plugins, presets } = require('@fui/babel-preset-fineui').configs.base(api);
    return {
        presets,
        plugins: [...plugins.map((plugin) => {
            if(plugin === '@babel/plugin-proposal-class-properties') {
                return [
                    '@babel/plugin-proposal-class-properties',
                    {
                        "loose": true
                    }
                ]
            }
            return plugin;
        }), [
                '@babel/plugin-proposal-private-methods',
                {
                    "loose": true
                }
            ],
            [
                "@babel/plugin-proposal-private-property-in-object",
                {
                    "loose": true
                }
            ]

        ],
    }
};
