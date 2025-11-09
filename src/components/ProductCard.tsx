import React from 'react';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from '../types/Product';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, quantity, onAdd, onRemove }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          ${product.price.toFixed(2)}
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">
            {product.category}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 h-10">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">{product.unit}</span>
          <span className="text-xs text-gray-400">Stok: {product.stock}</span>
        </div>

        {quantity === 0 ? (
          <button
            onClick={onAdd}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-200"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Tambah ke Keranjang</span>
          </button>
        ) : (
          <div className="flex items-center justify-between bg-gray-100 rounded-lg p-2">
            <button
              onClick={onRemove}
              className="bg-white hover:bg-gray-200 text-gray-700 rounded-lg p-2 transition-colors duration-200"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-lg text-gray-900">{quantity}</span>
            <button
              onClick={onAdd}
              disabled={quantity >= product.stock}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white rounded-lg p-2 transition-colors duration-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
