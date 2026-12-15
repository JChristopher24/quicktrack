import { db } from '#lib/server/db.js';

export async function load() {
    const [products] = await db.query('SELECT `id`, `name`, `price`, `image` FROM products');

    return { products };
}

