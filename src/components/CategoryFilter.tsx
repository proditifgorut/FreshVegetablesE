import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-8">
      <button
        onClick={() => onSelectCategory('All')}
        className={`px-4 md:px-6 py-2 rounded-full font-medium transition-all duration-200 ${
          selectedCategory === 'All'
            ? 'bg-green-600 text-white shadow-lg'
            : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
      >
        Semua Produk
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 md:px-6 py-2 rounded-full font-medium transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
