import { useState, useEffect } from 'react';
import type { OrderStatus } from '../types';

interface Coordinate {
    lat: number;
    lng: number;
}

// Mock restaurant location (e.g., Central Park)
const RESTAURANT_LOCATION: Coordinate = { lat: 40.785091, lng: -73.968285 };

// Simulate delivery route
export const useDeliveryTracking = (status: OrderStatus, destination?: Coordinate) => {
    const [position, setPosition] = useState<Coordinate>(RESTAURANT_LOCATION);

    useEffect(() => {
        if (status === 'Order Received' || status === 'Preparing') {
            setPosition(RESTAURANT_LOCATION);
            return;
        }

        if (status === 'Delivered' && destination) {
            setPosition(destination);
            return;
        }

        if (status === 'Out for Delivery' && destination) {
            const interval = setInterval(() => {
                setPosition(prev => {
                    const latDiff = destination.lat - prev.lat;
                    const lngDiff = destination.lng - prev.lng;

                    // Move 5% of the remaining distance
                    if (Math.abs(latDiff) < 0.0001 && Math.abs(lngDiff) < 0.0001) {
                        return destination;
                    }

                    return {
                        lat: prev.lat + latDiff * 0.05,
                        lng: prev.lng + lngDiff * 0.05
                    };
                });
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [status, destination]);

    return position;
};
