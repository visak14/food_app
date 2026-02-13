import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to center map on location change
const RecenterMap: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng]);
    }, [lat, lng, map]);
    return null;
};

export const Checkout: React.FC = () => {
    const { items, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: ''
    });
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setIsLoadingLocation(true);
        setError('');

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                setLocation({ lat: latitude, lng: longitude });

                try {
                    // Reverse Geocoding using OpenStreetMap Nominatim API
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();

                    if (data && data.display_name) {
                        setFormData(prev => ({ ...prev, address: data.display_name }));
                    } else {
                        setFormData(prev => ({ ...prev, address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` }));
                    }
                } catch (error) {
                    console.error("Reverse geocoding failed:", error);
                    setFormData(prev => ({ ...prev, address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` }));
                } finally {
                    setIsLoadingLocation(false);
                }
            },
            () => {
                setError('Unable to retrieve your location');
                setIsLoadingLocation(false);
            }
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            const orderItems = items.map(item => ({
                menuItemId: item.id,
                quantity: item.quantity
            }));

            const order = await api.createOrder(orderItems, formData);
            clearCart();
            navigate(`/order/${order.id}`);
        } catch (err: any) {
            setError(err.response?.data?.error?.message || 'Failed to place order');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (items.length === 0) {
        return <div className="text-center py-12">Your cart is empty. <a href="/" className="text-blue-600 underline">Go back to menu</a></div>;
    }

    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Checkout</h2>

                {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">{error}</div>}

                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold mb-2">Order Summary</h3>
                    <p className="text-gray-600">Total Items: {items.reduce((acc, item) => acc + item.quantity, 0)}</p>
                    <p className="text-xl font-bold mt-2">Total: ${total.toFixed(2)}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                        <div className="flex gap-2">
                            <textarea
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                                rows={3}
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                            />
                            <button
                                type="button"
                                onClick={handleGetLocation}
                                disabled={isLoadingLocation}
                                className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors self-start"
                                title="Get Current Location"
                            >
                                <MapPin size={20} className={isLoadingLocation ? "animate-pulse" : ""} />
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                            type="tel"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Placing Order...' : 'Place Order'}
                    </button>
                </form>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-inner h-[400px] md:h-auto relative">
                <MapContainer
                    center={location || { lat: 51.505, lng: -0.09 }}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {location && (
                        <>
                            <Marker position={[location.lat, location.lng]} />
                            <RecenterMap lat={location.lat} lng={location.lng} />
                        </>
                    )}
                </MapContainer>
                {!location && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/5 pointer-events-none">
                        <p className="bg-white/90 px-4 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur-sm">
                            Enter address or click location icon
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
