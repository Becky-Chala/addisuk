'use client'

import { useState } from 'react'
import Header from '@/components/header'
import ItemCard from '@/components/item-card'
import { Button } from '@/components/ui/button'
import { mockItems } from '@/lib/mock-data'
import { Eye, Heart, Trash2, Plus } from 'lucide-react'
import Link from 'next/link'

export default function MyListingsPage() {
  const [listings, setListings] = useState(mockItems.slice(0, 4))
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setListings(listings.filter((item) => item.id !== id))
    setDeletingId(null)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">My Listings</h1>
            <p className="text-slate-600">Manage and view your listed items</p>
          </div>
          <Link href="/sell">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 w-full sm:w-auto">
              <Plus className="w-4 h-4" />
              New Listing
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Views</p>
                <p className="text-2xl font-bold text-slate-900">{listings.length * 47}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Favorites</p>
                <p className="text-2xl font-bold text-slate-900">{listings.length * 12}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-green-600">${Math.floor(listings.length * 5000 / 10)}</span>
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Value</p>
                <p className="text-2xl font-bold text-slate-900">${listings.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Listings Table */}
        {listings.length > 0 ? (
          <>
            <div className="hidden md:block bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Item</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Price</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Views</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Saves</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Status</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listings.map((item) => (
                      <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-900 truncate">{item.title}</p>
                              <p className="text-xs text-slate-500">{item.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">${item.price.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">247</td>
                        <td className="px-6 py-4 text-sm text-slate-600">18</td>
                        <td className="px-6 py-4">
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                              ✏️
                            </button>
                            <button
                              onClick={() => setDeletingId(item.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-4">
              {listings.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                  <div className="flex gap-4 mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-grow min-w-0">
                      <h3 className="font-semibold text-slate-900 truncate">{item.title}</h3>
                      <p className="text-sm text-slate-600">{item.category}</p>
                      <p className="text-lg font-bold text-slate-900 mt-1">${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-4 text-center text-sm">
                    <div className="bg-slate-50 rounded p-2">
                      <p className="text-slate-600 text-xs">Views</p>
                      <p className="font-semibold text-slate-900">247</p>
                    </div>
                    <div className="bg-slate-50 rounded p-2">
                      <p className="text-slate-600 text-xs">Saves</p>
                      <p className="font-semibold text-slate-900">18</p>
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      <p className="text-xs text-green-700 font-semibold">Active</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition text-sm font-medium">
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDeletingId(item.id)}
                      className="flex-1 px-3 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">No listings yet</h2>
            <p className="text-slate-600 mb-6">Start selling by creating your first listing</p>
            <Link href="/sell">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">Create Listing</Button>
            </Link>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Delete Listing?</h3>
            <p className="text-slate-600 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deletingId)}
                className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
