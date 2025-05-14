
import React from 'react';
import { cn } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  count?: number;
}

interface CategorySelectorProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategorySelector = ({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}: CategorySelectorProps) => {
  return (
    <div className="flex overflow-x-auto pb-2 -mx-4 px-4 space-x-2">
      {categories.map((category) => (
        <button
          key={category.id}
          className={cn(
            "flex items-center justify-center px-4 py-2 whitespace-nowrap rounded-full text-sm transition-all",
            activeCategory === category.id
              ? "bg-appGreen text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          )}
          onClick={() => onCategoryChange(category.id)}
        >
          <span>{category.name}</span>
          {category.count !== undefined && (
            <span className={cn(
              "ml-1.5 text-xs py-0.5 px-1.5 rounded-full",
              activeCategory === category.id
                ? "bg-white bg-opacity-30 text-white"
                : "bg-gray-200 text-gray-700"
            )}>
              {category.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategorySelector;
