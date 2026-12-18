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

<div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>