<script>
    let { data } = $props();
</script>

<h1>Browse Products</h1>

<p>We have {data.products.length} products.</p>

{#if data.products.length === 0}
    <p>Nothing available yet, Come back later!</p>
{:else}
<ul>
    {#each data.products as product}
        <li>{product.name}: ${product.price}</li>
    {/each}
</ul>
    
{/if}
