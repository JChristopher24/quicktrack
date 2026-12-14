<script>
    let { data } = $props();
</script>

<h1>QuickTrack</h1>

<p>{data.products[0].name}: ${data.products[0].price}</p>

<p>{data.products[1].name}: ${data.products[1].price}</p>

<p>{data.products[2].name}: ${data.products[2].price}</p>