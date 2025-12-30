'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useHotels } from '@/hooks/useHotels'
import { motion } from 'framer-motion'
import { Search, MapPin, Star, Wifi, Coffee, Car, Loader2 } from 'lucide-react'

export default function HotelsPage() {
  const [searchParams, setSearchParams] = useState({
    city: '',
    minRating: 0,
    minPrice: 0,
    maxPrice: 1000,
    page: 1,
    limit: 12,
  })

  const { data, isLoading, error } = useHotels(searchParams)

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSearchParams({ ...searchParams, page: 1 })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Search Section */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 py-16 text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Find Your Perfect Hotel
            </h1>
            <p className="text-xl text-center mb-8 text-gray-100">
              Discover amazing places to stay around the world
            </p>

            <form onSubmit={handleSearch} className="bg-white rounded-xl p-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City or Destination
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      className="input pl-10 text-gray-900"
                      value={searchParams.city}
                      onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Rating
                  </label>
                  <select
                    className="input text-gray-900"
                    value={searchParams.minRating}
                    onChange={(e) =>
                      setSearchParams({ ...searchParams, minRating: Number(e.target.value) })
                    }
                  >
                    <option value="0">Any Rating</option>
                    <option value="3">3+ Stars</option>
                    <option value="4">4+ Stars</option>
                    <option value="4.5">4.5+ Stars</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select
                    className="input text-gray-900"
                    onChange={(e) => {
                      const [min, max] = e.target.value.split('-').map(Number)
                      setSearchParams({ ...searchParams, minPrice: min, maxPrice: max })
                    }}
                  >
                    <option value="0-1000">Any Price</option>
                    <option value="0-100">$0 - $100</option>
                    <option value="100-250">$100 - $250</option>
                    <option value="250-500">$250 - $500</option>
                    <option value="500-1000">$500+</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-4">
                <Search className="mr-2 h-5 w-5" />
                Search Hotels
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="container">
          {isLoading && (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-600">Failed to load hotels. Please try again later.</p>
            </div>
          )}

          {data && data.data.length === 0 && (
            <div className="bg-gray-100 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg">No hotels found matching your criteria.</p>
              <button
                onClick={() => setSearchParams({ ...searchParams, city: '', minRating: 0 })}
                className="btn btn-primary mt-4"
              >
                Clear Filters
              </button>
            </div>
          )}

          {data && data.data.length > 0 && (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-gray-600">
                  Found <span className="font-semibold">{data.meta.totalCount}</span> hotels
                </p>
                <select className="input w-48">
                  <option>Sort by: Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating: High to Low</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.data.map((hotel, index) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={hotel.images[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'}
                            alt={hotel.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="font-semibold">{hotel.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                            {hotel.name}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-600 mb-3">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">
                              {hotel.city}, {hotel.country}
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {hotel.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {hotel.amenities.slice(0, 3).map((amenity) => (
                              <span
                                key={amenity}
                                className="inline-flex items-center text-xs bg-gray-100 px-2 py-1 rounded-full"
                              >
                                {amenity === 'wifi' && <Wifi className="h-3 w-3 mr-1" />}
                                {amenity === 'breakfast' && <Coffee className="h-3 w-3 mr-1" />}
                                {amenity === 'parking' && <Car className="h-3 w-3 mr-1" />}
                                {amenity}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t">
                            <div>
                              <p className="text-sm text-gray-600">From</p>
                              <p className="text-2xl font-bold text-primary-600">
                                ${hotel.pricePerNight}
                                <span className="text-sm text-gray-600 font-normal">/night</span>
                              </p>
                            </div>
                            <button className="btn btn-primary btn-sm">View Details</button>
                          </div>
                        </div>
                      </div>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {data.meta.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  <button
                    onClick={() => setSearchParams({ ...searchParams, page: searchParams.page - 1 })}
                    disabled={!data.meta.hasPrevPage}
                    className="btn btn-secondary btn-sm"
                  >
                    Previous
                  </button>
                  <span className="flex items-center px-4">
                    Page {data.meta.currentPage} of {data.meta.totalPages}
                  </span>
                  <button
                    onClick={() => setSearchParams({ ...searchParams, page: searchParams.page + 1 })}
                    disabled={!data.meta.hasNextPage}
                    className="btn btn-secondary btn-sm"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
