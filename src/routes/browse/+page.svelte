<script>
    import ProductCard from '#lib/ProductCard.svelte';
    let { data } = $props();
</script>

<h1>Browse Products</h1>

<p>We have {data.products.length} products.</p>

{#if data.products.length === 0}
    <p>Nothing available yet, Come back later!</p>
{:else}
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 card bg-base-100 shadow-sm">
        {#each data.products as product}

            <ProductCard {product} />
        {/each}
    </div> 
{/if}