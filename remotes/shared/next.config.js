const NextFederationPlugin = require("@module-federation/nextjs-mf");

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "shared",
        remotes: {},
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./": "./pages/index.tsx",
          "./shared": "./pages/shared",
          "./Button": "./components/Button",
          "./Icon": "./components/Icon",
          "./Footer": "./components/Footer",
        },

        shared: {
          react: { singleton: true, eager: true },
          "react-dom": { singleton: true, eager: true },
          "react-icons": {
            singleton: true,
            eager: true,
          },
        },

        extraOptions: {
          exposePages: true,
          automaticAsyncBoundary: true,
          enableUrlLoaderFix: true,
          skipSharingNextInternals: true, // این خط مهم است
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
