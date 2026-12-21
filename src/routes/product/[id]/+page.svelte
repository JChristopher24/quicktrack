<script>
    let { data } = $props();
</script>

<div class="card bg-base-100 shadow-sm">
    <div class="card-body">
        {#if data.product.image}
                <img src={data.product.image} alt={data.product.name} class="object-cover rounded-2xl" width="50%" />
            {:else}
                <div class= " w-100 bg-base-300 grid place-items-center">No image yet</div>
        {/if}

        <h1>{data.product.name}</h1>
        <p>{data.product.description}</p>
        <p>${data.product.price}</p>

        <div class="flex gap-2">
            <button class="btn btn-primary" disabled>
                Add to Cart
            </button>
            <button class="btn btn-primary">
                <a href="/browse">
                    Back to Browse
                </a>
            </button>
        </div>
    </div>
</div>