<script>
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Vite-imagetools - Optimizing images - Svelper</title>
	<meta
		name="description"
		content="Optimize sizes and format of your images for the modern web. - A collection fun stuff built with Svelte, useful libraries, frameworks and copy/paste utils."
	/>
</svelte:head>

<section>
	<h2>Optimizing images - Vite-imagetools</h2>
	<p>
		If you would like to optimize the size of your images, you can use the <a
			href="https://github.com/JonasKruckenberg/imagetools/tree/main/packages/vite"
			rel="noopener noreferrer"
		>
			vite-imagetools
		</a>
		plugin.
	</p>
	<p>
		Check out how Svelper uses it in the <a
			href={resolve('/code/components/vite-imagetools-in-sveltekit')}
		>
			vite-imagetools-in-sveltekit
		</a> component.
	</p>
</section>
