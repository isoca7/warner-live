const postcssImport = require("postcss-import");
const postcssNested = require('postcss-nested');
const postcssPresetEnv = require("postcss-preset-env");
const cssnano = require("cssnano");
const mixins = require("postcss-mixins");
const simpleVars = require("postcss-simple-vars");


// postcss.config.cjs
module.exports = {
plugins: [
postcssImport(),
mixins(),
simpleVars(),
postcssNested(),
postcssPresetEnv({
  
stage: 1
})
]}

