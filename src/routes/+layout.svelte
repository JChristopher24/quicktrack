<script>
	import './layout.css';
	let { children } = $props();
</script>

<nav>
	<a href="/">Home</a>
	<a href="/browse">Browse</a>
	<a href="/contact">Contact</a>
</nav>

{@render children()}
