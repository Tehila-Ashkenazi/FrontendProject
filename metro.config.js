const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
config.resolver.sourceExts.push('css');


module.exports = withNativeWind(config, {  input: './src/global.css',
 inlineRem: 16,});


// const { getDefaultConfig } = require('expo/metro-config');
// const { withNativeWind } = require('nativewind/metro');

// const config = getDefaultConfig(__dirname);

// config.resolver.sourceExts.push('css');

// module.exports = withNativeWind(config, { 
//   input: './src/global.css',
//   inlineRem: 16,
// });

