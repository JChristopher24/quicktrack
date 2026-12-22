import { db } from '#lib/server/db.js';

export async function load({ url }) {
    const q = url.searchParams.get('q');

    let sql ='SELECT `id`, `name`, `price`, `image` FROM products WHERE 1 = 1';
    let values = [];

    if(q) {
        sql += ' AND `name` LIKE ?';
        values.push('%' + q + '%');
    }

    let category = url.searchParams.get('category');
    let sort = url.searchParams.get('sort');

    if (category) {
        sql += ' AND `category_id` = ?';
        values.push(category);
    }

    const [categories] = await db.query('SELECT * FROM `categories`')
    const [products] = await db.query(sql, values);
    return { products, categories, q, category, sort };
}

