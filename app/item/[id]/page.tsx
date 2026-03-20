'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/header'
import { Button } from '@/components/ui/button'
import { mockItems } from '@/lib/mock-data'
import { ArrowLeft, Heart, Share2, MessageCircle } from 'lucide-react'

export default function ItemDetail() {
  const params = useParams()
  const router = useRouter()
  const [isSaved, setIsSaved] = useState(false)

  const item = mockItems.find((item) => item.id === params.id)

  if (!item) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-blue-500 hover:text-blue-600 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Item not found</h1>
            <p className="text-slate-600 mb-6">The item you're looking for doesn't exist.</p>
            <Link href="/">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">Back to Home</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Image Section */}
          <div className="md:col-span-2">
            <div className="bg-slate-100 rounded-xl overflow-hidden aspect-square mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-slate-100 rounded-lg overflow-hidden aspect-square cursor-pointer hover:opacity-70 transition">
                  <img
                    src={item.image}
                    alt={`${item.title} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="md:col-span-1 space-y-6">
            {/* Price and Title */}
            <div>
              <p className="text-sm font-semibold text-blue-500 uppercase tracking-wide mb-2">{item.category}</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">{item.title}</h1>
              <p className="text-3xl font-bold text-slate-900">${item.price.toLocaleString()}</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </div>

            {/* Seller Card */}
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={item.seller.avatar}
                  alt={item.seller.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-slate-900">{item.seller.name}</p>
                  <p className="text-sm text-slate-600">@{item.seller.username}</p>
                </div>
              </div>
              <a
                href={`https://t.me/${item.seller.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Contact on Telegram
                </Button>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="flex-1 py-3 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 transition flex items-center justify-center gap-2"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
                />
                <span className="hidden sm:inline text-sm font-medium">Save</span>
              </button>
              <button className="flex-1 py-3 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 transition flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5 text-slate-600" />
                <span className="hidden sm:inline text-sm font-medium">Share</span>
              </button>
            </div>

            {/* Posted Date */}
            <p className="text-xs text-slate-500 text-center">Posted on {new Date(item.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Related Items */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">More from this seller</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockItems
              .filter((i) => i.seller.username === item.seller.username && i.id !== item.id)
              .slice(0, 3)
              .map((relatedItem) => (
                <Link key={relatedItem.id} href={`/item/${relatedItem.id}`}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer">
                    <div className="bg-slate-100 aspect-square overflow-hidden">
                      <img
                        src={relatedItem.image}
                        alt={relatedItem.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-slate-900 text-sm line-clamp-2">{relatedItem.title}</h3>
                      <p className="text-lg font-bold text-slate-900 mt-2">${relatedItem.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>
    </div>
  )
}
