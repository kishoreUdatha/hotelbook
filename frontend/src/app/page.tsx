'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search, Hotel, UtensilsCrossed, Shield, Clock, Award, MapPin, Star, TrendingUp, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFeaturedHotels } from '@/hooks/useHotels'

// Indian cities for autocomplete
const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Goa',
  'Udaipur', 'Agra', 'Kochi', 'Mysore', 'Varanasi'
]

export default function HomePage() {
  const router = useRouter()
  const [searchCity, setSearchCity] = useState('')
  const [filteredCities, setFilteredCities] = useState<string[]>([])
  const [showCitySuggestions, setShowCitySuggestions] = useState(false)

  const { data: featuredHotelsData } = useFeaturedHotels(3)

  // Filter cities based on search input
  useEffect(() => {
    if (searchCity) {
      const filtered = INDIAN_CITIES.filter(city =>
        city.toLowerCase().includes(searchCity.toLowerCase())
      )
      setFilteredCities(filtered)
      setShowCitySuggestions(true)
    } else {
      setFilteredCities([])
      setShowCitySuggestions(false)
    }
  }, [searchCity])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/hotels?city=${encodeURIComponent(searchCity)}`)
  }

  const handleCitySelect = (city: string) => {
    setSearchCity(city)
    setShowCitySuggestions(false)
  }

  // Popular Indian destinations with actual data
  const popularDestinations = [
    {
      name: 'Mumbai, Maharashtra',
      image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800&q=80',
      city: 'Mumbai',
    },
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
      city: 'Goa',
    },
    {
      name: 'Jaipur, Rajasthan',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
      city: 'Jaipur',
    },
    {
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
      city: 'Kochi',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with Search */}
      <section className="relative min-h-[90vh] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&q=80"
            alt="Indian Heritage Hotel"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/90 via-red-800/85 to-pink-900/90" />
        </div>

        {/* Content */}
        <div className="container relative z-10 flex min-h-[90vh] items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-5xl text-center text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6 inline-block rounded-full bg-white/10 px-6 py-2 backdrop-blur-sm"
            >
              <span className="text-sm font-medium">🇮🇳 Discover Incredible India</span>
            </motion.div>

            <h1 className="mb-6 font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Book Your Perfect
              <span className="bg-gradient-to-r from-orange-300 via-yellow-300 to-pink-300 bg-clip-text text-transparent"> Hotel & Resort</span> in India
            </h1>

            <p className="mb-10 text-xl text-gray-100 sm:text-2xl">
              Discover premium hotels and luxury resorts across India.
              <br className="hidden sm:block" />
              Best prices guaranteed in INR.
            </p>

            {/* Search Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mx-auto max-w-3xl"
            >
              <form onSubmit={handleSearch} className="bg-white rounded-2xl p-6 shadow-2xl">
                {/* City Search with Autocomplete */}
                <div className="relative">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-orange-600" />
                    <input
                      type="text"
                      placeholder="Search by city (e.g., Mumbai, Delhi, Goa...)"
                      className="w-full pl-14 pr-4 py-4 text-lg text-gray-900 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:ring-2 focus:ring-orange-200 outline-none"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                      onFocus={() => searchCity && setShowCitySuggestions(true)}
                    />
                  </div>

                  {/* City Autocomplete Dropdown */}
                  {showCitySuggestions && filteredCities.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto"
                    >
                      {filteredCities.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => handleCitySelect(city)}
                          className="w-full px-6 py-3 text-left hover:bg-orange-50 transition-colors flex items-center gap-3 text-gray-900"
                        >
                          <MapPin className="h-4 w-4 text-orange-600" />
                          {city}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Search className="h-5 w-5" />
                  Search Hotels & Resorts
                </button>
              </form>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-16 grid grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold">100+</div>
                <div className="text-sm text-gray-200">Hotels & Resorts</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold">15+</div>
                <div className="text-sm text-gray-200">Indian Cities</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold">5K+</div>
                <div className="text-sm text-gray-200">Happy Guests</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="h-12 w-8 rounded-full border-2 border-white/50 p-2">
            <div className="h-2 w-2 animate-bounce rounded-full bg-white" />
          </div>
        </motion.div>
      </section>

      {/* Popular Indian Destinations */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 font-display text-4xl font-bold lg:text-5xl">
              Popular <span className="text-orange-600">Indian Destinations</span>
            </h2>
            <p className="text-xl text-gray-600">Explore India's most beautiful cities</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularDestinations.map((destination, index) => (
              <motion.div
                key={destination.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl cursor-pointer"
                onClick={() => router.push(`/hotels?city=${destination.city}`)}
              >
                <div className="relative h-80">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      <h3 className="text-2xl font-bold">{destination.name}</h3>
                    </div>
                    <button className="mt-3 text-sm bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors">
                      Explore Now →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="bg-gradient-to-br from-gray-50 to-orange-50/30 py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 font-display text-4xl font-bold lg:text-5xl">
              Featured <span className="text-orange-600">Hotels & Resorts</span>
            </h2>
            <p className="text-xl text-gray-600">Hand-picked luxury hotels and resorts across India</p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredHotelsData?.map((hotel, index) => (
              <motion.div
                key={hotel._id || hotel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'}
                    alt={hotel.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-lg">
                    ₹{hotel.pricePerNight?.toLocaleString('en-IN')}/night
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-xl font-bold line-clamp-1">{hotel.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="font-semibold">{hotel.rating}</span>
                    </div>
                  </div>
                  <div className="mb-4 flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{hotel.city}</span>
                  </div>
                  <Link
                    href={`/hotels?city=${encodeURIComponent(hotel.city)}`}
                    className="btn btn-primary w-full"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/hotels" className="btn btn-lg btn-primary">
              View All Hotels
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 font-display text-4xl font-bold lg:text-5xl">
              Why Choose <span className="text-orange-600">Us</span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need for a perfect booking experience in India</p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Search,
                title: 'Easy Search',
                description: 'Find perfect hotels & resorts across 15+ Indian cities',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                icon: Shield,
                title: 'INR Payments',
                description: 'All prices in Indian Rupees with secure payment gateway',
                color: 'from-green-500 to-emerald-500',
              },
              {
                icon: Clock,
                title: 'Instant Confirmation',
                description: 'Get immediate booking confirmation via email and SMS',
                color: 'from-purple-500 to-pink-500',
              },
              {
                icon: TrendingUp,
                title: 'Best Prices',
                description: 'Guaranteed lowest prices for hotels and resorts in India',
                color: 'from-orange-500 to-red-500',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group card text-center"
              >
                <div className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center text-white"
          >
            <Award className="mx-auto mb-6 h-20 w-20 animate-pulse" />
            <h2 className="mb-4 font-display text-4xl font-bold lg:text-5xl">
              Ready to Book Your Stay?
            </h2>
            <p className="mb-8 text-xl text-gray-100">
              Choose from 100+ premium hotels and luxury resorts across India
            </p>

            <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/hotels"
                  className="btn btn-lg inline-flex items-center bg-white px-8 py-4 text-lg font-semibold text-orange-600 shadow-xl hover:bg-gray-50"
                >
                  <Hotel className="mr-2 h-6 w-6" />
                  Browse All Hotels
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/hotels?featured=true"
                  className="btn btn-lg inline-flex items-center border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white hover:bg-white hover:text-orange-600"
                >
                  <Award className="mr-2 h-6 w-6" />
                  View Featured
                </Link>
              </motion.div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span>Secure INR Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                <span>100% India Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>15+ Cities Covered</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
