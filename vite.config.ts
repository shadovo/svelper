import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-vercel';
import preprocess from 'svelte-preprocess';
import autoprefixer from 'autoprefixer';
import { imagetools } from 'vite-imagetools';
import path from 'path';

const supportedExtensions = ['png', 'jpg', 'jpeg'];

export default defineConfig(() => {
	const config = {
		plugins: [
			imagetools({
				defaultDirectives: (url) => {
					const extension = url.pathname.substring(url.pathname.lastIndexOf('.') + 1);
					if (supportedExtensions.includes(extension)) {
						return new URLSearchParams({
							format: 'webp;' + extension,
							as: 'picture',
						});
					}
					return new URLSearchParams();
				},
			}),
			sveltekit({
				// Consult https://github.com/sveltejs/svelte-preprocess
				// for more information about preprocessors
				preprocess: preprocess({
					postcss: {
						plugins: [autoprefixer()],
					},
				}),
				inspector: {
					holdMode: true,
					toggleButtonPos: 'bottom-right',
				},
				inlineStyleThreshold: 10000,
				adapter: adapter({
					runtime: 'nodejs26.x',
				}),
				alias: {
					$img: path.resolve('src/images'),
					$data: path.resolve('src/data'),
				},
			}),
		],
		resolve: {
			alias: {
				$img: path.resolve('src/images'),
			},
		},
	};
	return config;
});
