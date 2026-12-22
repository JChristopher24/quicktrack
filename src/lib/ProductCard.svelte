<script>
    let { product } = $props();
</script>

<div class=" rounded-xl p-2">
    <figure>
        {#if product.image}
            <img src={product.image} alt={product.name} class="h-48 w-full object-cover" />
        {:else}
            <div class= "h-48 w-full bg-base-300 grid place-items-center">No image yet</div>
        {/if}
    </figure>

    <div>
        <h2 class="text-lg font-semibold">
            <a href="/product/{product.id}" class="link link-hover">
                {product.name}
            </a>
        </h2>
        <p class="text-xl font-bold">${product.price}</p>
    </div>

    <div class="flex gap-2">
            <button class="btn btn-primary" disabled>
                Add to Cart
            </button>
            <button class="btn btn-primary" disabled>
                Buy Now
            </button>
        </div>
</div>