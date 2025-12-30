'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRestaurants } from '@/hooks/useRestaurants'
import { motion } from 'framer-motion'
import { Search, MapPin, Star, UtensilsCrossed, Clock, DollarSign, Loader2 } from 'lucide-react'

export default function RestaurantsPage() {
  const [searchParams, setSearchParams] = useState({
    city: '',
    cuisine: [] as string[],
    priceRange: '',
    minRating: 0,
    page: 1,
    limit: 12,
  })

  const { data, isLoading, error } = useRestaurants(searchParams)

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSearchParams({ ...searchParams, page: 1 })
  }

  const priceRangeDisplay = (range: string) => {
    switch (range) {
      case 'budget':
        return '$'
      case 'moderate':
        return '$$'
      case 'upscale':
        return '$$$'
      case 'luxury':
        return '$$$$'
      default:
        return range
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Search Section */}
      <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 py-16 text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Discover Amazing Restaurants
            </h1>
            <p className="text-xl text-center mb-8 text-gray-100">
              Reserve tables at the finest dining establishments worldwide
            </p>

            <form onSubmit={handleSearch} className="bg-white rounded-xl p-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City or Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Where do you want to dine?"
                      className="input pl-10 text-gray-900"
                      value={searchParams.city}
                      onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuisine
                  </label>
                  <select
                    className="input text-gray-900"
                    onChange={(e) =>
                      setSearchParams({
                        ...searchParams,
                        cuisine: e.target.value ? [e.target.value] : [],
                      })
                    }
                  >
                    <option value="">All Cuisines</option>
                    <option value="Italian">Italian</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Indian">Indian</option>
                    <option value="French">French</option>
                    <option value="Mexican">Mexican</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select
                    className="input text-gray-900"
                    value={searchParams.priceRange}
                    onChange={(e) => setSearchParams({ ...searchParams, priceRange: e.target.value })}
                  >
                    <option value="">Any Price</option>
                    <option value="budget">$ Budget</option>
                    <option value="moderate">$$ Moderate</option>
                    <option value="upscale">$$$ Upscale</option>
                    <option value="luxury">$$$$ Luxury</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-4">
                <Search className="mr-2 h-5 w-5" />
                Search Restaurants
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
              <Loader2 className="h-12 w-12 animate-spin text-orange-600" />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-600">Failed to load restaurants. Please try again later.</p>
            </div>
          )}

          {data && data.data.length === 0 && (
            <div className="bg-gray-100 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg">No restaurants found matching your criteria.</p>
              <button
                onClick={() => setSearchParams({ ...searchParams, city: '', cuisine: [] })}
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
                  Found <span className="font-semibold">{data.meta.totalCount}</span> restaurants
                </p>
                <select className="input w-48">
                  <option>Sort by: Recommended</option>
                  <option>Rating: High to Low</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.data.map((restaurant, index) => (
                  <motion.div
                    key={restaurant.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link href={`/restaurants/${restaurant.id}`}>
                      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={restaurant.images[0] || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80'}
                            alt={restaurant.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="font-semibold">{restaurant.rating}</span>
                            </div>
                          </div>
                          <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full shadow-lg text-sm font-semibold">
                            {priceRangeDisplay(restaurant.priceRange)}
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-orange-600 transition-colors">
                            {restaurant.name}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-600 mb-3">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">
                              {restaurant.city}, {restaurant.country}
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {restaurant.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {restaurant.cuisine.slice(0, 3).map((cuisine) => (
                              <span
                                key={cuisine}
                                className="inline-flex items-center text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                              >
                                <UtensilsCrossed className="h-3 w-3 mr-1" />
                                {cuisine}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                            {restaurant.openingHours && Object.keys(restaurant.openingHours).length > 0 && (
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>Open Today</span>
                              </div>
                            )}
                            {restaurant.parkingAvailable && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                Parking Available
                              </span>
                            )}
                          </div>

                          <button className="btn btn-primary w-full">Reserve Table</button>
                        </div>
                      </div>
                    </Link>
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
