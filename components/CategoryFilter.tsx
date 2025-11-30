'use client'

import { Category } from '@/types'
import { useState } from 'react'

interface CategoryFilterProps {
  categories: Category[]
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null)
      // Reset filter - show all facts
      const allCards = document.querySelectorAll('[data-category]')
      allCards.forEach(card => {
        (card as HTMLElement).style.display = 'block'
      })
    } else {
      setSelectedCategory(categoryId)
      // Filter facts by category
      const allCards = document.querySelectorAll('[data-category]')
      allCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category')
        if (cardCategory === categoryId) {
          (card as HTMLElement).style.display = 'block'
        } else {
          (card as HTMLElement).style.display = 'none'
        }
      })
    }
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Filter by Category</h2>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            setSelectedCategory(null)
            const allCards = document.querySelectorAll('[data-category]')
            allCards.forEach(card => {
              (card as HTMLElement).style.display = 'block'
            })
          }}
          className={`px-6 py-3 rounded-full font-semibold transition-all ${
            selectedCategory === null
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          All Facts
        </button>
        
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {category.metadata.name}
          </button>
        ))}
      </div>
    </div>
  )
}