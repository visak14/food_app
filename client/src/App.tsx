import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderStatus } from './components/OrderStatus';
import { ShoppingBag, Search, ShoppingCart } from 'lucide-react';

const Navbar: React.FC<{ searchTerm: string, onSearch: (term: string) => void }> = ({ searchTerm, onSearch }) => {
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold flex items-center gap-2 text-gray-900 shrink-0 hover:opacity-80 transition-opacity">
          <ShoppingBag className="text-black" />
          <span className="hidden sm:inline">FoodApp</span>
        </Link>

        <div className="flex-1 max-w-md relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-black sm:text-sm transition-all"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <nav className="flex items-center gap-6">
          {/* <Link to="/" className="text-gray-600 hover:text-black transition-colors font-medium hidden sm:block">Menu</Link> */}
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-black transition-colors group">
            <ShoppingCart size={24} className="group-hover:scale-105 transition-transform" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold leading-none text-white transform bg-red-600 rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar searchTerm={searchTerm} onSearch={setSearchTerm} />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Menu searchTerm={searchTerm} />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order/:id" element={<OrderStatus />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
