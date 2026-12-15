import { db } from '#lib/server/db.js';

export async function load() {
    const [products] = await db.query('SELECT * FROM products');

    return { products };
}

