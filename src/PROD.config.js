const path = require('path');
const merge = require('webpack-merge');
const common = require('./webpack.common.config.js');

module.exports = merge(common, {
    output: {   
        path: path.resolve(__dirname, './src/'),
        filename: 'bundle.prod.js',
    },
    mode: 'production'
});