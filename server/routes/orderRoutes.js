const express = require("express");
const orderController = require("../controllers/orderController");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

// Customers must be logged in to manage orders
router.use(requireAuth);

// Order routes
router.post("/", orderController.createOrder);
router.get("/", orderController.getOrders);
router.put("/:id", orderController.updateOrder);
router.delete("/:id", orderController.deleteOrder);

module.exports = router;