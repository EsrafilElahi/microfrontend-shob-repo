const NextFederationPlugin = require("@module-federation/nextjs-mf");

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'home',
        remotes: {},
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './': './pages/index.tsx',
          './home': './pages/home',
        },

        extraOptions: {
          exposePages: true,
        },
      })
    );

    return config;
  }
};

module.exports = nextConfig;
