import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { orders, menuItems } from '../data/store';
import { Order, OrderItem } from '../models/types';
import { z } from 'zod';

const orderSchema = z.object({
    items: z.array(z.object({
        menuItemId: z.string(),
        quantity: z.number().positive()
    })).min(1),
    deliveryDetails: z.object({
        name: z.string().min(1),
        address: z.string().min(1),
        phone: z.string().min(1)
    })
});

export const createOrder = (req: Request, res: Response) => {
    const result = orderSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({ error: result.error });
    }

    const { items, deliveryDetails } = result.data;

    // Calculate total
    let total = 0;
    items.forEach((item) => {
        const menuItem = menuItems.find(m => m.id === item.menuItemId);
        if (menuItem) {
            total += menuItem.price * item.quantity;
        }
    });

    const newOrder: Order = {
        id: uuidv4(),
        items: items.map(i => ({ ...i, quantity: i.quantity })),
        deliveryDetails,
        total,
        status: 'Order Received',
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);

    // Simulate status updates
    setTimeout(() => {
        const order = orders.find(o => o.id === newOrder.id);
        if (order) order.status = 'Preparing';
    }, 10000);

    setTimeout(() => {
        const order = orders.find(o => o.id === newOrder.id);
        if (order) order.status = 'Out for Delivery';
    }, 20000);

    setTimeout(() => {
        const order = orders.find(o => o.id === newOrder.id);
        if (order) order.status = 'Delivered';
    }, 30000);

    res.status(201).json(newOrder);
};

export const updateOrderStatus = (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    const order = orders.find(o => o.id === id);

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

export const getOrder = (req: Request, res: Response) => {
    const { id } = req.params;
    const order = orders.find(o => o.id === id);

    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
};
