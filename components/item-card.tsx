'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import type { Item } from '@/lib/mock-data'

interface ItemCardProps {
  item: Item
}

export default function ItemCard({ item }: ItemCardProps) {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <Link href={`/item/${item.id}`}>
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-slate-100 aspect-square">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Save Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsSaved(!isSaved)
            }}
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Title */}
          <h3 className="font-semibold text-slate-900 text-sm line-clamp-2 group-hover:text-blue-600 transition">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-600 mt-1 line-clamp-1">{item.description}</p>

          {/* Price */}
          <div className="mt-3 mb-3">
            <p className="text-lg font-bold text-slate-900">
              ${item.price.toLocaleString()}
            </p>
          </div>

          {/* Seller Info */}
          <div className="mt-auto pt-3 border-t border-slate-100 flex items-center gap-2">
            <img
              src={item.seller.avatar}
              alt={item.seller.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <div className="flex-grow min-w-0">
              <p className="text-xs font-medium text-slate-700 truncate">{item.seller.name}</p>
              <p className="text-xs text-slate-500">@{item.seller.username}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
