const Order = require("../models/orderModel");
const meals = require("../data/meals");

// Check the selected meals and calculate the total
function prepareOrder(items) {
    if (!Array.isArray(items) || items.length === 0) {
        return null;
    }

    const orderItems = [];
    const selectedMeals = new Set();
    let totalCents = 0;

    for (const item of items) {
        if (!item || typeof item !== "object") {
            return null;
        }

        const meal = meals.find(meal => meal.id === item.mealId);

        if (!meal || !Number.isInteger(item.quantity) ||
            item.quantity < 1 || item.quantity > 99 ||
            selectedMeals.has(item.mealId)) {
            return null;
        }

        selectedMeals.add(item.mealId);

        orderItems.push({
            mealId: meal.id,
            name: meal.name,
            quantity: item.quantity,
            price: meal.price
        });

        totalCents += Math.round(meal.price * 100) * item.quantity;
    }

    return {
        items: orderItems,
        totalPrice: totalCents / 100
    };
}

// Place a new order
async function createOrder(req, res) {
    try {
        const orderData = prepareOrder(req.body?.items);

        if (!orderData) {
            return res.status(400).json({
                message: "Please select valid meals and quantities."
            });
        }

        const order = await Order.createOrder(
            req.session.userId,
            orderData.items,
            orderData.totalPrice
        );

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to place order."
        });
    }
}

// Display the customer's orders
async function getOrders(req, res) {
    try {
        const orders = await Order.getOrders(req.session.userId);

        res.status(200).json({ orders });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to retrieve orders."
        });
    }
}

// Update a customer's order
async function updateOrder(req, res) {
    try {
        const orderId = Number(req.params.id);
        const orderData = prepareOrder(req.body?.items);

        if (!Number.isInteger(orderId) || orderId < 1 ||
            orderId > 2147483647 || !orderData) {
            return res.status(400).json({
                message: "Invalid order information."
            });
        }

        const order = await Order.updateOrder(
            orderId,
            req.session.userId,
            orderData.items,
            orderData.totalPrice
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found or cannot be updated."
            });
        }

        res.status(200).json({
            message: "Order updated successfully!",
            order
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to update order."
        });
    }
}

// Cancel a customer's order
async function deleteOrder(req, res) {
    try {
        const orderId = Number(req.params.id);

        if (!Number.isInteger(orderId) || orderId < 1 ||
            orderId > 2147483647) {
            return res.status(400).json({
                message: "Invalid order ID."
            });
        }

        const order = await Order.deleteOrder(
            orderId,
            req.session.userId
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found or cannot be cancelled."
            });
        }

        res.status(200).json({
            message: "Order cancelled successfully!"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to cancel order."
        });
    }
}

module.exports = {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
};