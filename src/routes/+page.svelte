<script>
    import ProductCard from '#lib/ProductCard.svelte';
    let { data } = $props();
</script>

<h1>QuickTrack</h1>

{#each data.products as product}
    <ProductCard {product} />
{/each}