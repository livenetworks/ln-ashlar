import { build } from 'vite';
import { resolve, join } from 'path';
import fs from 'fs';
import * as sass from 'sass-embedded';

const __dirname = resolve();
const componentsDir = resolve(__dirname, 'components');
const themeDir = resolve(__dirname, 'theme');
const distDir = resolve(__dirname, 'dist');
const demoDistDir = resolve(__dirname, 'demo/dist');

// Ensure output directories exist (dist/ must be a real directory, not a symlink — npm pack ignores symlinks)
try {
	if (fs.lstatSync(distDir).isSymbolicLink()) {
		try {
			fs.unlinkSync(distDir);
		} catch {
			fs.rmdirSync(distDir);
		}
		console.warn('⚠ Removed symlink dist/ (npm pack ignores symlinks); recreating as a real directory.');
	}
} catch {
	// dist/ does not exist yet
}
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
if (!fs.existsSync(demoDistDir)) fs.mkdirSync(demoDistDir, { recursive: true });

const components = fs.readdirSync(componentsDir).filter(file => {
	const stat = fs.statSync(join(componentsDir, file));
	return stat.isDirectory() && file !== 'ln-core';
});

// Command line arguments
const isWatch = process.argv.includes('--watch');

const masterConfig = {
	configFile: false,
	build: {
		outDir: 'demo/dist',
		emptyOutDir: false,
		lib: {
			entry: resolve(__dirname, 'components/index.js'),
			name: 'Ashlar',
			formats: ['es', 'iife'],
			fileName: (format) => format === 'es' ? 'ashlar.js' : 'ashlar.iife.js'
		},
		watch: isWatch ? {} : null
	}
};

// Generates config for a single standalone component
function getComponentConfig(entryName, srcPath) {
	return {
		configFile: false,
		build: {
			outDir: 'components',
			emptyOutDir: false,
			lib: {
				entry: { [entryName]: srcPath },
				formats: ['iife'],
				name: 'AshlarComponent',
				fileName: (format, name) => `${name}.js`
			},
			watch: isWatch ? {} : null
		}
	};
}


function copyFlags() {
	const srcDir = resolve(__dirname, 'assets/flags');
	if (!fs.existsSync(srcDir)) return;

	const target = resolve(__dirname, 'demo/assets/flags');
	if (!fs.existsSync(target)) fs.mkdirSync(target, { recursive: true });
	fs.cpSync(srcDir, target, { recursive: true });
	console.log('✓ Copied flag assets to demo/assets/flags');
}

function compileSassFiles() {
	console.log('Compiling Modular SCSS bundles (Core, Theme, Full, Dev)...');

	const stylesheets = [
		{ src: 'ashlar-core.scss', out: 'ashlar-core.css' },
		{ src: 'ashlar-theme.scss', out: 'ashlar-theme.css' },
		{ src: 'ashlar-landing.scss', out: 'ashlar-landing.css' },
		{ src: 'ashlar.scss', out: 'ashlar.css' },
		{ src: 'ashlar-relaxed.scss', out: 'ashlar-relaxed.css' },
		{ src: 'ashlar-dev.scss', out: 'ashlar-dev.css' }
	];

	for (const { src, out } of stylesheets) {
		const srcPath = join(themeDir, src);
		if (!fs.existsSync(srcPath)) continue;

		// Unminified / Expanded for demo/dist
		const result = sass.compile(srcPath, {
			style: 'expanded',
			sourceMap: false
		});

		// Minified / Compressed for dist
		const resultMin = sass.compile(srcPath, {
			style: 'compressed',
			sourceMap: false
		});

		fs.writeFileSync(join(demoDistDir, out), result.css);
		fs.writeFileSync(join(distDir, out), resultMin.css);
		console.log(`✓ Compiled ${out}`);
	}
}

async function run() {
	console.log('Building Master JS Bundle...');
	await build(masterConfig);

	// Also copy built JS to dist/
	if (fs.existsSync(join(demoDistDir, 'ashlar.js'))) {
		fs.copyFileSync(join(demoDistDir, 'ashlar.js'), join(distDir, 'ashlar.js'));
	}
	if (fs.existsSync(join(demoDistDir, 'ashlar.iife.js'))) {
		fs.copyFileSync(join(demoDistDir, 'ashlar.iife.js'), join(distDir, 'ashlar.iife.js'));
	}

	const devJsConfig = {
		configFile: false,
		build: {
			outDir: 'demo/dist',
			emptyOutDir: false,
			lib: {
				entry: resolve(__dirname, 'components/ln-debug/src/ln-debug.js'),
				name: 'AshlarDev',
				formats: ['es', 'iife'],
				fileName: (format) => format === 'es' ? 'ashlar-dev.js' : 'ashlar-dev.iife.js'
			},
			watch: isWatch ? {} : null
		}
	};

	console.log('Building Dev JS Bundle (ashlar-dev)...');
	await build(devJsConfig);
	if (fs.existsSync(join(demoDistDir, 'ashlar-dev.js'))) {
		fs.copyFileSync(join(demoDistDir, 'ashlar-dev.js'), join(distDir, 'ashlar-dev.js'));
	}
	if (fs.existsSync(join(demoDistDir, 'ashlar-dev.iife.js'))) {
		fs.copyFileSync(join(demoDistDir, 'ashlar-dev.iife.js'), join(distDir, 'ashlar-dev.iife.js'));
	}

	compileSassFiles();
	copyFlags();

	console.log('Building Standalone Components (sequentially to prevent resource issues)...');
	
	// Collect all entries to build
	const entriesToBuild = [];
	for (const comp of components) {
		const srcPath = join(componentsDir, comp, 'src', `${comp}.js`);
		if (fs.existsSync(srcPath)) {
			entriesToBuild.push({ entryName: `${comp}/${comp}`, srcPath });
		}
	}

	console.log(`Found ${entriesToBuild.length} components to compile.`);

	// Build them one by one
	for (let i = 0; i < entriesToBuild.length; i++) {
		const { entryName, srcPath } = entriesToBuild[i];
		console.log(`[${i + 1}/${entriesToBuild.length}] Compiling ${entryName}...`);
		const config = getComponentConfig(entryName, srcPath);
		for (let attempt = 0; attempt < 3; attempt++) {
			try {
				await build(config);
				break;
			} catch (err) {
				if (attempt === 2) throw err;
				await new Promise(r => setTimeout(r, 150));
			}
		}
	}

	console.log('All builds completed successfully!');
}

run().catch(err => {
	console.error('Build failed:', err);
	process.exit(1);
});
