import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { apiRouter } from '../src/routes/api';
// Need body parser
const app = express();
app.use(express.json());
app.use('/api', apiRouter);

describe('Order API', () => {
    it('should create a new order', async () => {
        const newOrder = {
            items: [{ menuItemId: '1', quantity: 2 }],
            deliveryDetails: {
                name: 'John Doe',
                address: '123 Main St',
                phone: '555-0123'
            }
        };
        const res = await request(app).post('/api/orders').send(newOrder);
        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.status).toBe('Order Received');
        expect(res.body.items).toHaveLength(1);
        expect(res.body.total).toBeGreaterThan(0);
    });

    it('should return 400 for invalid order data', async () => {
        const invalidOrder = {
            items: [], // Empty items
            deliveryDetails: { name: '' }
        };
        const res = await request(app).post('/api/orders').send(invalidOrder);
        expect(res.status).toBe(400);
    });

    it('should retrieve an order by ID', async () => {
        // First create a valid order
        const newOrder = {
            items: [{ menuItemId: '2', quantity: 1 }],
            deliveryDetails: { name: 'Jane', address: '456 Elm', phone: '555-9876' }
        };
        const createRes = await request(app).post('/api/orders').send(newOrder);
        const orderId = createRes.body.id;

        // Then retrieve
        const res = await request(app).get(`/api/orders/${orderId}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(orderId);
        expect(res.body.status).toBe('Order Received');
    });
});
