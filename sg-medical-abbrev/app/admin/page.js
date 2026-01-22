'use client'

import { useState } from 'react'
import abbreviations from '../../data/abbreviations.json'

export default function AdminPage() {
  const [formData, setFormData] = useState({
    abbreviation: '',
    full_name: '',
    description: '',
    category: 'Clinical Terms',
    related: '',
  })
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const categories = [...new Set(abbreviations.map(item => item.category))].sort()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/abbreviations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          id: formData.abbreviation.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          related: formData.related.split(',').map(r => r.trim()).filter(r => r),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('✅ Abbreviation added successfully! Refresh the page to see it.')
        setFormData({
          abbreviation: '',
          full_name: '',
          description: '',
          category: 'Clinical Terms',
          related: '',
        })
      } else {
        setMessage(`❌ Error: ${data.error}`)
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600">Add new medical abbreviations to the database</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.startsWith('✅')
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white border-2 border-gray-200 rounded-lg p-6 shadow-lg">
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Abbreviation *
            </label>
            <input
              type="text"
              name="abbreviation"
              value={formData.abbreviation}
              onChange={handleChange}
              required
              placeholder="e.g., SGH, BP, ICU"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              placeholder="e.g., Singapore General Hospital"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Detailed description of what this abbreviation means..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Related Terms (comma-separated abbreviations)
            </label>
            <input
              type="text"
              name="related"
              value={formData.related}
              onChange={handleChange}
              placeholder="e.g., TTSH, NUH, KKH"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
            <p className="text-sm text-gray-500 mt-1">
              Optional: Enter related abbreviation codes separated by commas
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Adding...' : 'Add Abbreviation'}
          </button>
        </form>

        <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">📝 Instructions</h2>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>• Fill in all required fields marked with *</li>
            <li>• The abbreviation will be automatically converted to a URL-friendly ID</li>
            <li>• Related terms should be the abbreviation codes (e.g., "SGH, TTSH") not full names</li>
            <li>• After adding, you'll need to rebuild the site for SEO pages to be generated</li>
            <li>• The data is saved to <code className="bg-yellow-100 px-1 rounded">data/abbreviations.json</code></li>
          </ul>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-red-600 hover:text-red-700 font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
