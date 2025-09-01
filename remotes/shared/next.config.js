const NextFederationPlugin = require("@module-federation/nextjs-mf");

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'shared',
        remotes: {},
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './': './pages/index.tsx',
          './shared': './pages/shared',
          './Button': './components/Button'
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
