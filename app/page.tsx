'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/header'
import SearchBar from '@/components/search-bar'
import CategoryFilter from '@/components/category-filter'
import ItemCard from '@/components/item-card'
import { mockItems } from '@/lib/mock-data'
import { Empty } from '@/components/ui/empty'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    return mockItems.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === null || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">Buy & Sell Locally</h1>
          <p className="text-slate-600 mb-6">Find amazing deals or list your items for sale</p>
          <SearchBar onSearch={setSearchQuery} />
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Categories</h2>
          <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div>
            <p className="text-sm text-slate-600 mb-4">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <Empty
            icon="Search"
            title="No items found"
            description={
              searchQuery
                ? `No items match "${searchQuery}" in ${selectedCategory || 'all categories'}`
                : `No items found in ${selectedCategory || 'this category'}`
            }
          />
        )}
      </main>
    </div>
  )
}
