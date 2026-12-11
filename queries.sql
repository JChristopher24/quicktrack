-- What products cost less than $200?

SELECT `name` 
FROM `products` 
WHERE `price` < 200

-- What's in one category? use the id you wrote down

SELECT `name`
FROM `products`
WHERE `category_id` = 1

-- What are all the products, A to Z?

SELECT `name`
FROM `products`
ORDER BY `name`

-- What are your three cheapest products?

SELECT `name`
FROM `products`
ORDER BY `price`
LIMIT 3

-- What is the most expensive product in one category?

SELECT `name`
FROM `products`
WHERE `category_id` = 1
ORDER BY `price` DESC
LIMIT 1

-- Find every product whose name starts with I

SELECT `name`
FROM `products`
WHERE `name` LIKE 'I%'

