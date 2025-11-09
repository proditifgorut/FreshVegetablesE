import React from 'react';
import { ShoppingCart, Leaf } from 'lucide-react';
import { CartItem } from '../types/Product';

interface HeaderProps {
  cart: CartItem[];
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cart, onCartClick }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="bg-green-600 p-2 rounded-lg">
              <Leaf className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">Sayur Segar</h1>
              <p className="text-xs md:text-sm text-gray-600 hidden sm:block">Organik & Segar</p>
            </div>
          </div>

          <button
            onClick={onCartClick}
            className="relative bg-green-600 hover:bg-green-700 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg flex items-center space-x-2 transition-colors duration-200"
          >
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
            <span className="hidden sm:inline font-medium">Keranjang</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
