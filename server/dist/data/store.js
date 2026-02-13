"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orders = exports.menuItems = void 0;
exports.menuItems = [
    // Pizzas
    {
        id: '1',
        name: 'Margherita Pizza',
        description: 'Classic tomato sauce, fresh mozzarella, basil due to seasonal availability',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Pizzas'
    },
    {
        id: '101',
        name: 'Pepperoni Feast',
        description: 'Double pepperoni with extra cheese on a crispy crust',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Pizzas'
    },
    {
        id: '102',
        name: 'Veggie Supreme',
        description: 'Loaded with bell peppers, onions, mushrooms, and olives',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Pizzas'
    },
    // Burgers
    {
        id: '2',
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty, cheddar cheese, lettuce, tomato, special sauce',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Burgers'
    },
    {
        id: '201',
        name: 'Bacon BBQ Burger',
        description: 'Smoky BBQ sauce, crispy bacon, and onion rings',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Burgers'
    },
    {
        id: '202',
        name: 'Mushroom Swiss',
        description: 'Sautéed mushrooms and melting Swiss cheese',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Burgers'
    },
    // Fast Food / Sides
    {
        id: '3',
        name: 'Spicy Chicken Wings',
        description: 'Crispy wings tossed in our signature hot sauce',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1608039829572-78524f79c2c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fast Food'
    },
    {
        id: '301',
        name: 'Loaded Fries',
        description: 'Crispy fries topped with cheese sauce and bacon bits',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1573080496982-b73693711b51?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fast Food'
    },
    // Cakes / Desserts
    {
        id: '401',
        name: 'Chocolate Fudge Cake',
        description: 'Rich dark chocolate layers with ganache frosting',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Cakes'
    },
    {
        id: '402',
        name: 'Strawberry Cheesecake',
        description: 'Creamy cheesecake topped with fresh glazed strawberries',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Cakes'
    },
    {
        id: '403',
        name: 'Red Velvet Slice',
        description: 'Classic red velvet with tangy cream cheese frosting',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Cakes'
    }
];
exports.orders = [];
