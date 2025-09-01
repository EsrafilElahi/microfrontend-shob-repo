const NextFederationPlugin = require("@module-federation/nextjs-mf");

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "checkout",
        remotes: {},
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./checkout": "./pages/checkout",
          "./Test": "./components/Test",
        },

        extraOptions: {
          exposePages: true,
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
