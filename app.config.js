module.exports = ({ config }) => {
  return {
    ...config,
    android: {
      ...config.android,
      package: config.android?.package || 'com.sharma.droneops',
      config: {
        googleMaps: {
          apiKey: process.env.GOOGLE_MAPS_API_KEY || '',
        },
      },
    },
    ios: {
      ...config.ios,
      bundleIdentifier: config.ios?.bundleIdentifier || 'com.sharma.droneops',
    },
    extra: {
      ...config.extra,
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
    },
  };
};
