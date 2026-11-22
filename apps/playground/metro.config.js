// Expo detects the npm workspace and sets watchFolders/nodeModulesPaths.
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// inlineRem: 16 → 1rem = 16 px, the same as on the web (NativeWind's default is 14).
module.exports = withNativeWind(getDefaultConfig(__dirname), { input: './global.css', inlineRem: 16 });
