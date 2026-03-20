'use client'

import { categories } from '@/lib/mock-data'

interface CategoryFilterProps {
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = selectedCategory === null ? category === 'All Categories' : category === selectedCategory
        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category === 'All Categories' ? null : category)}
            className={`px-4 py-2 rounded-full font-medium text-sm transition-all ${
              isActive
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
