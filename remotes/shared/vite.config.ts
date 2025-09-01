import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shared',
      filename: 'remoteEntry.js',
      exposes: {
        "./Button": "./src/Button.jsx",

        './components': './src/components',
        './hooks': './src/hooks',
        './lib': './src/lib',
        './ButtonShared': './src/components/Button',
        "./Test": "./src/components/Test",

      },
    }),

  ],

  build: {
		modulePreload: false,
		target: "esnext",
		minify: false,
		cssCodeSplit: false,
	},
})


