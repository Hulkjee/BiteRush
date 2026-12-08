const pool = require("../db");

// Create a new order
async function createOrder(userId, items, totalPrice) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(
            `INSERT INTO orders (user_id, total_price)
             VALUES ($1, $2)
             RETURNING *`,
            [userId, totalPrice]
        );

        const order = result.rows[0];

        for (const item of items) {
            await client.query(
                `INSERT INTO order_items
                 (order_id, meal_id, meal_name, quantity, price)
                 VALUES ($1, $2, $3, $4, $5)`,
                [
                    order.id,
                    item.mealId,
                    item.name,
                    item.quantity,
                    item.price
                ]
            );
        }

        await client.query("COMMIT");

        return order;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

// Get all orders for the logged-in customer
async function getOrders(userId) {
    const result = await pool.query(
        `SELECT orders.*,
            COALESCE(
                json_agg(order_items ORDER BY order_items.id)
                FILTER (WHERE order_items.id IS NOT NULL),
                '[]'::json
            ) AS items
         FROM orders
         LEFT JOIN order_items
         ON orders.id = order_items.order_id
         WHERE orders.user_id = $1
         GROUP BY orders.id
         ORDER BY orders.created_at DESC`,
        [userId]
    );

    return result.rows;
}

// Update an existing order
async function updateOrder(orderId, userId, items, totalPrice) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(
            `UPDATE orders
             SET total_price = $1
             WHERE id = $2 AND user_id = $3
             AND status = 'Pending'
             RETURNING *`,
            [totalPrice, orderId, userId]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");
            return null;
        }

        await client.query(
            "DELETE FROM order_items WHERE order_id = $1",
            [orderId]
        );

        for (const item of items) {
            await client.query(
                `INSERT INTO order_items
                 (order_id, meal_id, meal_name, quantity, price)
                 VALUES ($1, $2, $3, $4, $5)`,
                [
                    orderId,
                    item.mealId,
                    item.name,
                    item.quantity,
                    item.price
                ]
            );
        }

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

// Cancel an order
async function deleteOrder(orderId, userId) {
    const result = await pool.query(
        `DELETE FROM orders
         WHERE id = $1 AND user_id = $2
         AND status = 'Pending'
         RETURNING *`,
        [orderId, userId]
    );

    return result.rows[0];
}

module.exports = {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
};