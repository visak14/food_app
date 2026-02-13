import React, { useEffect, useState } from 'react';
import { api } from '../api';
import type { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';


interface MenuProps {
    searchTerm: string;
}

export const Menu: React.FC<MenuProps> = ({ searchTerm }) => {
    const [items, setItems] = useState<MenuItem[]>([]);
    const { addToCart } = useCart();
    const [loading, setLoading] = useState(true);

    // Group items by category
    const categories = Array.from(new Set(items.map(i => i.category || 'Other')));

    useEffect(() => {
        api.getMenu()
            .then(setItems)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
    );

    if (filteredItems.length === 0) return (
        <div className="text-center py-12">
            <h3 className="text-xl text-gray-600">No items found matching "{searchTerm}"</h3>
        </div>
    );

    return (
        <div className="space-y-12">
            {categories.map(category => {
                const categoryItems = filteredItems.filter(item => (item.category || 'Other') === category);

                if (categoryItems.length === 0) return null;

                return (
                    <section key={category} id={category.toLowerCase()} className="scroll-mt-24">
                        <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                            <span className="w-2 h-8 bg-black rounded-full"></span>
                            {category}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {categoryItems.map(item => (
                                <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                                    <div className="h-56 overflow-hidden relative bg-gray-100">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                e.currentTarget.src = `https://placehold.co/800x600/e0e0e0/333333?text=${encodeURIComponent(item.name)}`;
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">{item.name}</h3>
                                            <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{item.category}</span>
                                        </div>
                                        <p className="text-gray-600 mb-4 line-clamp-2 text-sm flex-1 leading-relaxed">{item.description}</p>
                                        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                                            <span className="text-xl font-bold text-gray-900">${item.price.toFixed(2)}</span>
                                            <button
                                                onClick={() => addToCart(item)}
                                                className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-gray-800 active:scale-95 transition-all flex items-center gap-2 text-sm font-medium shadow-lg shadow-gray-200"
                                            >
                                                <Plus size={18} /> Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
};
