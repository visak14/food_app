import { Router } from 'express';
import { menuItems } from '../data/store';
import { createOrder, getOrder, updateOrderStatus } from '../controllers/orderController';

export const apiRouter = Router();

apiRouter.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

apiRouter.get('/menu', (req, res) => {
    res.json(menuItems);
});

apiRouter.post('/orders', createOrder);
apiRouter.get('/orders/:id', getOrder);
apiRouter.put('/orders/:id/status', updateOrderStatus);
