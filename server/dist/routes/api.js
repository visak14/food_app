"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const store_1 = require("../data/store");
const orderController_1 = require("../controllers/orderController");
exports.apiRouter = (0, express_1.Router)();
exports.apiRouter.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});
exports.apiRouter.get('/menu', (req, res) => {
    res.json(store_1.menuItems);
});
exports.apiRouter.post('/orders', orderController_1.createOrder);
exports.apiRouter.get('/orders/:id', orderController_1.getOrder);
exports.apiRouter.put('/orders/:id/status', orderController_1.updateOrderStatus);
