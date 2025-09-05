const NextFederationPlugin = require("@module-federation/nextjs-mf");

const HOME_APP_URL =
  process.env.NEXT_PUBLIC_HOME_APP_URL || "http://localhost:3001";

const CHECKOUT_APP_URL =
  process.env.NEXT_PUBLIC_CHECKOUT_APP_URL || "http://localhost:3002";

const SHARED_APP_URL =
  "http://localhost:3003";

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
    // حل مشکل resolve ماژول‌های React
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve.alias,
        "react/jsx-runtime": require.resolve("react/jsx-runtime"),
        "react/jsx-dev-runtime": require.resolve("react/jsx-dev-runtime"),
      },
    };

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
        extraOptions: {
          exposePages: true,
          // automaticAsyncBoundary: true,
          // enableUrlLoaderFix: true,
          // skipSharingNextInternals: true, // این خط مهم است
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
