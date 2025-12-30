'use client'

import { useEffect, useState } from 'react'
import { adminService } from '@/lib/services/admin.service'
import toast from 'react-hot-toast'
import { Search, Star, MapPin, DollarSign } from 'lucide-react'

interface Hotel {
  id: string
  name: string
  description: string
  starRating: number
  status: string
  totalRooms: number
  priceRange: string
  images: string[]
  address: {
    city: string
    country: string
  }
  rooms?: Array<{
    id: string
    type: string
    isAvailable: boolean
  }>
}

export default function HotelsManagement() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [ratingFilter, setRatingFilter] = useState('')

  useEffect(() => {
    loadData()
  }, [statusFilter, ratingFilter])

  const loadData = async () => {
    try {
      setLoading(true)
      const [hotelsData, statsData] = await Promise.all([
        adminService.getAllHotelsAdmin({
          status: statusFilter || undefined,
          starRating: ratingFilter ? parseInt(ratingFilter) : undefined,
          search: search || undefined
        }),
        adminService.getHotelStats()
      ])
      setHotels(hotelsData.hotels || [])
      setStats(statsData.overview || {})
    } catch (error) {
      toast.error('Failed to load hotels data')
      console.error('Load hotels error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    loadData()
  }

  const getStatusBadgeColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hotel Management</h1>
        <p className="text-gray-500 mt-1">Manage all hotels on the platform</p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-600">Total Hotels</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalHotels || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-600">Active Hotels</p>
            <p className="mt-2 text-3xl font-bold text-green-600">{stats.activeHotels || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-600">Total Rooms</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">{stats.totalRooms || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-600">Occupancy Rate</p>
            <p className="mt-2 text-3xl font-bold text-purple-600">{stats.occupancyRate || 0}%</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Hotels
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Rating
            </label>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>
      </div>

      {/* Hotels Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : hotels.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">
          No hotels found
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex">
                {hotel.images && hotel.images.length > 0 ? (
                  <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-48 h-48 object-cover"
                  />
                ) : (
                  <div className="w-48 h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">No image</span>
                  </div>
                )}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{hotel.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < hotel.starRating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">({hotel.starRating} stars)</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(hotel.status)}`}>
                      {hotel.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {hotel.address?.city}, {hotel.address?.country}
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="text-sm">
                      <span className="text-gray-600">Total Rooms:</span>
                      <span className="ml-2 font-semibold text-gray-900">{hotel.totalRooms}</span>
                    </div>
                    {hotel.rooms && (
                      <div className="text-sm">
                        <span className="text-gray-600">Available:</span>
                        <span className="ml-2 font-semibold text-green-600">
                          {hotel.rooms.filter(r => r.isAvailable).length}
                        </span>
                      </div>
                    )}
                    <div className="text-sm flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-gray-600" />
                      <span className="font-semibold text-gray-900">{hotel.priceRange}</span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                    {hotel.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
