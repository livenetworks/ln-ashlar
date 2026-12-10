import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
	plugins: [],
	build: {
		outDir: 'demo/dist',
		emptyOutDir: true,
		lib: {
			entry: resolve(__dirname, 'components/index.js'),
			name: 'Ashlar',
			formats: ['es', 'iife'],
			fileName: (format) => format === 'es' ? 'ashlar.js' : 'ashlar.iife.js'
		},
		rollupOptions: {
			output: {
				assetFileNames: (assetInfo) => {
					if (assetInfo.name && assetInfo.name.endsWith('.css')) {
						return 'ashlar.css';
					}
					return 'assets/[name][extname]';
				}
			}
		}
	},
	css: {
		preprocessorOptions: {
			scss: {
				api: 'modern-compiler'
			}
		}
	}
});
