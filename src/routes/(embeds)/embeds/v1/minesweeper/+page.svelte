<script lang="ts">
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import Minesweeper from '#lib/games/Minesweeper.svelte';

	const params = browser ? page.url.searchParams : undefined;
	const columns = params?.get('columns') ?? undefined;
	const rows = params?.get('rows') ?? undefined;
	const mines = params?.get('mines') ?? undefined;
</script>

<svelte:head>
	<title>Minesweeper embed - Svelper</title>
	<meta
		name="description"
		content="An embed version of the Svelper minesweeper widget. - A collection fun stuff"
	/>
</svelte:head>

{#if browser}
	<Minesweeper {columns} {rows} {mines} />
{/if}
