<script>
    import ProductCard from '#lib/ProductCard.svelte';
    let { data } = $props();
</script>

<h1>Browse Products</h1>

<p>We have {data.products.length} products.</p>

<form method="GET" class="flex flex-wrap gap-2 items-end">
    <label>
        Search
        <input name="q" value={data.q} class="input"/>
    </label>
    <button class="btn btn-primary">Search</button>
</form>

{#if data.products.length === 0}
    <p>No products found.</p>
{:else}
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 card bg-base-100 shadow-sm">
        {#each data.products as product}

            <ProductCard {product} />
        {/each}
    </div> 
{/if}

