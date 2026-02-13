export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export interface OrderItem {
    menuItemId: string;
    quantity: number;
}

export interface DeliveryDetails {
    name: string;
    address: string;
    phone: string;
}

export type OrderStatus = 'Order Received' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface Order {
    id: string;
    items: OrderItem[];
    deliveryDetails: DeliveryDetails;
    total: number;
    status: OrderStatus;
    createdAt: string; // ISO string
}
