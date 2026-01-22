'use client'

import { useState, useEffect } from 'react'
import abbreviations from '../data/abbreviations.json'

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredResults, setFilteredResults] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Get unique categories
  const categories = ['All', ...new Set(abbreviations.map(item => item.category))]

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredResults([])
      return
    }

    const results = abbreviations.filter(item => {
      const matchesSearch =
        item.abbreviation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory

      return matchesSearch && matchesCategory
    })

    setFilteredResults(results.slice(0, 50)) // Limit to 50 results for performance
  }, [searchTerm, selectedCategory])

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
    if (searchTerm === '') {
      // Show all items in category
      const categoryItems = category === 'All'
        ? abbreviations.slice(0, 50)
        : abbreviations.filter(item => item.category === category).slice(0, 50)
      setFilteredResults(categoryItems)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          AbbrevLah! 🏥
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          Singapore's Medical Abbreviations Database
        </p>
        <p className="text-gray-500">
          Blur blur don't know what means? Search here lah! 🇸🇬
        </p>
      </div>

      {/* Search Box */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search abbreviations... (e.g., SGH, TTSH, MOH, BP)"
            className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 shadow-lg"
          />
          <div className="absolute right-4 top-4 text-gray-400">
            🔍
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === category
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredResults.length > 0 && (
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 text-gray-600">
            Found {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
          </div>
          <div className="space-y-4">
            {filteredResults.map(item => (
              <a
                key={item.id}
                href={`/${item.id}`}
                className="block bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-red-500 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-red-600 mb-1">
                      {item.abbreviation}
                    </h2>
                    <p className="text-lg text-gray-700 font-medium">
                      {item.full_name}
                    </p>
                  </div>
                  <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full whitespace-nowrap">
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {searchTerm && filteredResults.length === 0 && (
        <div className="text-center text-gray-500 mt-12">
          <p className="text-xl mb-2">Aiyo, cannot find leh! 😅</p>
          <p>Try searching for something else or check the categories above.</p>
        </div>
      )}

      {/* Popular Abbreviations */}
      {!searchTerm && filteredResults.length === 0 && (
        <div className="max-w-4xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Singapore Medical Terms</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {['sgh', 'ttsh', 'nuh', 'kkh', 'moh', 'medisave', 'chas', 'gp'].map(id => {
              const item = abbreviations.find(a => a.id === id)
              return item ? (
                <a
                  key={item.id}
                  href={`/${item.id}`}
                  className="block bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-red-500 hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-bold text-red-600 mb-1">
                    {item.abbreviation}
                  </h3>
                  <p className="text-sm text-gray-700 font-medium mb-1">
                    {item.full_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.description.slice(0, 100)}...
                  </p>
                </a>
              ) : null
            })}
          </div>
        </div>
      )}

      {/* AdSense Placeholder */}
      <div className="max-w-4xl mx-auto mt-12">
        <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <p className="text-gray-500">📢 AdSense Advertisement Space</p>
          <p className="text-sm text-gray-400 mt-2">Replace this with your Google AdSense code</p>
        </div>
      </div>
    </div>
  )
}
