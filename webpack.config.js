const path = require('path')
const CopyPlugin = require("copy-webpack-plugin")

module.exports = {
    mode: 'production',
    entry: path.resolve(__dirname, 'src', 'config.js'),
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'nocaljs-config.mjs',
        module: true,
        library: {
            type: 'module'
        }
    },
    experiments: {
        outputModule: true
    }
}