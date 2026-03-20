'use client'

import { useState } from 'react'
import Header from '@/components/header'
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/mock-data'
import { Upload, Check } from 'lucide-react'

interface FormData {
  title: string
  price: string
  description: string
  category: string
  image: File | null
}

export default function SellPage() {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    price: '',
    description: '',
    category: 'Electronics',
    image: null,
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
      }))
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      if (errors.image) {
        setErrors((prev) => ({
          ...prev,
          image: undefined,
        }))
      }
    }
  }

  const validateForm = () => {
    const newErrors: Partial<FormData> = {}
    if (!formData.title.trim()) newErrors.title = {} as any
    if (!formData.price || isNaN(parseFloat(formData.price))) newErrors.price = {} as any
    if (!formData.description.trim()) newErrors.description = {} as any
    if (!formData.image) newErrors.image = {} as any
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setIsSubmitted(true)
    setTimeout(() => {
      setFormData({
        title: '',
        price: '',
        description: '',
        category: 'Electronics',
        image: null,
      })
      setImagePreview(null)
      setIsSubmitted(false)
    }, 2000)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Item Listed Successfully!</h1>
            <p className="text-slate-600 mb-6">Your item has been posted and is now visible to buyers.</p>
            <Button
              onClick={() => window.location.href = '/'}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              View All Items
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">Sell an Item</h1>
          <p className="text-slate-600">Fill in the details below to list your item for sale</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">Item Photo</label>
            <div className="relative">
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-video">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null)
                      setFormData((prev) => ({ ...prev, image: null }))
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="block rounded-xl border-2 border-dashed border-slate-300 p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="font-medium text-slate-900">Click to upload or drag and drop</p>
                  <p className="text-sm text-slate-600">PNG, JPG up to 10MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            {errors.image && <p className="text-red-500 text-sm mt-2">Please upload an image</p>}
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-slate-900 mb-2">
              Item Title
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., iPhone 13 Pro - Excellent Condition"
              className={`w-full px-4 py-3 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.title ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">Please enter a title</p>}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-slate-900 mb-2">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              {categories.filter((c) => c !== 'All Categories').map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-semibold text-slate-900 mb-2">
              Price ($)
            </label>
            <input
              id="price"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              className={`w-full px-4 py-3 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.price ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">Please enter a valid price</p>}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-slate-900 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your item's condition, features, and any other details..."
              rows={5}
              className={`w-full px-4 py-3 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                errors.description ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">Please enter a description</p>}
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 text-base">
            List Item for Sale
          </Button>
        </form>
      </main>
    </div>
  )
}
