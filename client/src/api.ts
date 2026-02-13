import axios from 'axios';
import type { MenuItem, Order, DeliveryDetails } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = {
    getMenu: async (): Promise<MenuItem[]> => {
        const res = await axios.get(`${API_URL}/menu`);
        return res.data;
    },
    createOrder: async (items: { menuItemId: string; quantity: number }[], deliveryDetails: DeliveryDetails): Promise<Order> => {
        const res = await axios.post(`${API_URL}/orders`, { items, deliveryDetails });
        return res.data;
    },
    getOrder: async (id: string): Promise<Order> => {
        const res = await axios.get(`${API_URL}/orders/${id}`);
        return res.data;
    }
};
