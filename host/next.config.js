const NextFederationPlugin = require("@module-federation/nextjs-mf");

const HOME_APP_URL =
  process.env.NEXT_PUBLIC_HOME_APP_URL || "http://localhost:3001";

const CHECKOUT_APP_URL =
  process.env.NEXT_PUBLIC_CHECKOUT_APP_URL || "http://localhost:3002";

const SHARED_APP_URL =
  process.env.NEXT_PUBLIC_SHARED_APP_URL || "http://localhost:3003";

const renderRemotes = (isServer) => {
  const location = isServer ? "ssr" : "chunks";

  return {
    home: `home@${HOME_APP_URL}/_next/static/${location}/remoteEntry.js`,
    shared: `shared@${SHARED_APP_URL}/_next/static/${location}/remoteEntry.js`,
    checkout: `checkout@${CHECKOUT_APP_URL}/_next/static/${location}/remoteEntry.js`,
  };
};

const nextConfig = {
  /* config options here */
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "host",
        remotes: renderRemotes(isServer),
        filename: "static/chunks/remoteEntry.js",
        exposes: {},
        shared: {
          react: { singleton: true, eager: true },
          "react-dom": { singleton: true, eager: true },
        },
        // shared: {},
        // extraOptions:{
        //   exposePages: true
        // }
      })
    );

    return config;
  },
};

module.exports = nextConfig;
