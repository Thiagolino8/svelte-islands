<script lang="ts">
	import { getComponentAsString } from './islands.remote'

	const props: { path: string; props?: Record<string, unknown> } = $props()

	const component = $derived(await getComponentAsString(props))
</script>

<svelte:head>
	{@html component.head}
</svelte:head>

{@html component.body}
