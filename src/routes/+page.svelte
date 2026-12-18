<script>
    import ProductCard from '#lib/ProductCard.svelte';
    let { data } = $props();
</script>

<h1>QuickTrack</h1>

<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    {#each data.products as product}
        <ProductCard {product} />
    {/each}
</div>