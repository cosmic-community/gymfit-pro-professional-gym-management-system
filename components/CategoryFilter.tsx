'use client'

import { useState } from 'react'

const categories = [
  { key: 'all', value: 'All Equipment' },
  { key: 'cardio', value: 'Cardio' },
  { key: 'strength', value: 'Strength Training' },
  { key: 'free_weights', value: 'Free Weights' },
  { key: 'functional', value: 'Functional Training' },
]

export default function CategoryFilter() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedCategory(category.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category.key
                ? 'bg-primary-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {category.value}
          </button>
        ))}
      </div>
    </div>
  )
}