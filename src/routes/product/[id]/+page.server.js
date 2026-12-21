import { db } from '#lib/server/db.js';

export async function load({ params }) {
    const [rows] = await db.query(
        'SELECT * FROM products WHERE id = ?',
        [params.id]
    );
    return { product: rows[0] };
}