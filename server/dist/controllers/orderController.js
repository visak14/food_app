"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrder = exports.updateOrderStatus = exports.createOrder = void 0;
const uuid_1 = require("uuid");
const store_1 = require("../data/store");
const zod_1 = require("zod");
const orderSchema = zod_1.z.object({
    items: zod_1.z.array(zod_1.z.object({
        menuItemId: zod_1.z.string(),
        quantity: zod_1.z.number().positive()
    })).min(1),
    deliveryDetails: zod_1.z.object({
        name: zod_1.z.string().min(1),
        address: zod_1.z.string().min(1),
        phone: zod_1.z.string().min(1)
    })
});
const createOrder = (req, res) => {
    const result = orderSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({ error: result.error });
    }
    const { items, deliveryDetails } = result.data;
    // Calculate total
    let total = 0;
    items.forEach((item) => {
        const menuItem = store_1.menuItems.find(m => m.id === item.menuItemId);
        if (menuItem) {
            total += menuItem.price * item.quantity;
        }
    });
    const newOrder = {
        id: (0, uuid_1.v4)(),
        items: items.map(i => (Object.assign(Object.assign({}, i), { quantity: i.quantity }))),
        deliveryDetails,
        total,
        status: 'Order Received',
        createdAt: new Date().toISOString()
    };
    store_1.orders.push(newOrder);
    // Simulate status updates
    setTimeout(() => {
        const order = store_1.orders.find(o => o.id === newOrder.id);
        if (order)
            order.status = 'Preparing';
    }, 10000);
    setTimeout(() => {
        const order = store_1.orders.find(o => o.id === newOrder.id);
        if (order)
            order.status = 'Out for Delivery';
    }, 20000);
    setTimeout(() => {
        const order = store_1.orders.find(o => o.id === newOrder.id);
        if (order)
            order.status = 'Delivered';
    }, 30000);
    res.status(201).json(newOrder);
};
exports.createOrder = createOrder;
const updateOrderStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const order = store_1.orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    // Validate status
    const validStatuses = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
    }
    order.status = status;
    res.json(order);
};
exports.updateOrderStatus = updateOrderStatus;
const getOrder = (req, res) => {
    const { id } = req.params;
    const order = store_1.orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
};
exports.getOrder = getOrder;
