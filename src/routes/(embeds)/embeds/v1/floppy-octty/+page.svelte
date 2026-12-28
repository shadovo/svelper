<script lang="ts">
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import FloppyOctty from '#lib/games/FloppyOctty.svelte';

	const params = browser ? page.url.searchParams : undefined;
	const width = params?.get('width') ?? undefined;
	const height = params?.get('height') ?? undefined;
</script>

<svelte:head>
	<title>FloppyOctty embed - Svelper</title>
	<meta
		name="description"
		content="An embed version of the Svelper FloppyOctty widget. - A collection fun stuff"
	/>
</svelte:head>

<FloppyOctty {width} {height} />
