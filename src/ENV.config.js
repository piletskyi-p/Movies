const path = require('path');
const merge = require('webpack-merge');
const common = require('./webpack.common.config.js');
const modeObj = {mode: 'production'}

module.exports = merge(common, modeObj, env => {
    return {
    output: {   
        path: path.resolve(__dirname, './src/'),
        filename: 'bundle.env.js',
    }
}});