const NextFederationPlugin = require("@module-federation/nextjs-mf");

const CHECKOUT_APP_URL =
  process.env.NEXT_PUBLIC_CHECKOUT_APP_URL || "http://localhost:3002";

const SHARED_APP_URL =
  "http://localhost:3003";

const renderRemotes = (isServer) => {
  const location = isServer ? "ssr" : "chunks";

  return {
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
        name: "home",
        remotes: renderRemotes(isServer),
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./": "./pages/index.tsx",
          "./home": "./pages/index.tsx",
        },

        extraOptions: {
          exposePages: true,
          automaticPageStitching: true,
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
