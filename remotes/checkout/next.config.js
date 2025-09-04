const NextFederationPlugin = require("@module-federation/nextjs-mf");

const HOME_APP_URL =
  process.env.NEXT_PUBLIC_HOME_APP_URL || "http://localhost:3001";

const SHARED_APP_URL =
  "http://localhost:3003";

const renderRemotes = (isServer) => {
  const location = isServer ? "ssr" : "chunks";

  return {
    shared: `shared@${SHARED_APP_URL}/_next/static/${location}/remoteEntry.js`,
    home: `home@${HOME_APP_URL}/_next/static/${location}/remoteEntry.js`,
  };
};

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "checkout",
        remotes: renderRemotes(isServer),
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
