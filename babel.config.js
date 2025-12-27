// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // If you add other plugins (like module-resolver), put them here
      "react-native-reanimated/plugin", // MUST BE LAST
    ],
  };
};
