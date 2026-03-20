'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, Menu, X, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-lg text-slate-900 hidden sm:inline">MarketHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-700 hover:text-slate-900 font-medium transition">
              Browse
            </Link>
            <Link href="/sell" className="text-slate-700 hover:text-slate-900 font-medium transition">
              Sell
            </Link>
            <Link href="/my-listings" className="text-slate-700 hover:text-slate-900 font-medium transition">
              My Listings
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/sell">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full gap-2">
                <Plus className="w-4 h-4" />
                Sell Item
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200 pt-4 space-y-3">
            <Link href="/" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg">
              Browse
            </Link>
            <Link href="/sell" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg">
              Sell
            </Link>
            <Link href="/my-listings" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg">
              My Listings
            </Link>
            <Link href="/sell" className="block">
              <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full gap-2">
                <Plus className="w-4 h-4" />
                Sell Item
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
