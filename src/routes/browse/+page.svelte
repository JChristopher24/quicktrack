<script>
    let { data } = $props();
</script>

<h1>Browse Products</h1>

<p>We have {data.products.length} products.</p>

<ul>
    {#each data.products as product}
        <li>{product.name}: ${product.price}</li>
    {/each}
</ul>   

