'use client'

import { useEffect, useState } from 'react'
import { adminService, DashboardAnalytics } from '@/lib/services/admin.service'
import toast from 'react-hot-toast'
import {
  Users,
  UserCheck,
  UserPlus,
  UserX,
  Building2,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<DashboardAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d')

  useEffect(() => {
    loadAnalytics()
  }, [period])

  const loadAnalytics = async () => {
    try {
      setLoading(true)
      const data = await adminService.getDashboardAnalytics()
      setAnalytics(data)
    } catch (error) {
      toast.error('Failed to load analytics')
      console.error('Analytics error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="text-center text-gray-500 py-12">
        Failed to load analytics data
      </div>
    )
  }

  const stats = [
    {
      name: 'Total Users',
      value: analytics.overview.totalUsers,
      icon: Users,
      change: `+${analytics.overview.newUsers} new`,
      changeType: 'positive' as const,
      color: 'bg-blue-500'
    },
    {
      name: 'Active Users',
      value: analytics.overview.activeUsers,
      icon: UserCheck,
      change: `${((analytics.overview.activeUsers / analytics.overview.totalUsers) * 100).toFixed(1)}% of total`,
      changeType: 'neutral' as const,
      color: 'bg-green-500'
    },
    {
      name: 'New Users',
      value: analytics.overview.newUsers,
      icon: UserPlus,
      change: 'Last 30 days',
      changeType: 'positive' as const,
      color: 'bg-purple-500'
    },
    {
      name: 'Suspended',
      value: analytics.overview.suspendedUsers,
      icon: UserX,
      change: `${((analytics.overview.suspendedUsers / analytics.overview.totalUsers) * 100).toFixed(1)}% of total`,
      changeType: analytics.overview.suspendedUsers > 0 ? 'negative' as const : 'neutral' as const,
      color: 'bg-red-500'
    }
  ]

  if (analytics.hotel) {
    stats.push(
      {
        name: 'Total Hotels',
        value: analytics.hotel.totalHotels,
        icon: Building2,
        change: `${analytics.hotel.activeHotels} active`,
        changeType: 'neutral' as const,
        color: 'bg-indigo-500'
      },
      {
        name: 'Occupancy Rate',
        value: `${analytics.hotel.occupancyRate}%`,
        icon: TrendingUp,
        change: `${analytics.hotel.availableRooms}/${analytics.hotel.totalRooms} available`,
        changeType: parseFloat(analytics.hotel.occupancyRate) > 70 ? 'positive' as const : 'neutral' as const,
        color: 'bg-orange-500'
      }
    )
  }

  if (analytics.booking) {
    stats.push(
      {
        name: 'Total Bookings',
        value: analytics.booking.totalBookings || 0,
        icon: Calendar,
        change: `${analytics.booking.pendingBookings || 0} pending`,
        changeType: 'neutral' as const,
        color: 'bg-cyan-500'
      },
      {
        name: 'Revenue',
        value: `$${(analytics.booking.revenue || 0).toLocaleString()}`,
        icon: DollarSign,
        change: 'Total revenue',
        changeType: 'positive' as const,
        color: 'bg-emerald-500'
      }
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Monitor your platform's key metrics and performance</p>
        </div>
        <button
          onClick={loadAnalytics}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Refresh Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`mt-2 text-sm flex items-center gap-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' :
                    stat.changeType === 'negative' ? 'text-red-600' :
                    'text-gray-500'
                  }`}>
                    {stat.changeType === 'positive' && <TrendingUp className="w-4 h-4" />}
                    {stat.changeType === 'negative' && <TrendingDown className="w-4 h-4" />}
                    {stat.change}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Users by Role */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Users by Role</h3>
          <div className="space-y-3">
            {analytics.usersByRole.map((item) => (
              <div key={item.role} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {item.role.replace('_', ' ')}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{
                        width: `${(item.count / analytics.overview.totalUsers) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Users by Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Users by Status</h3>
          <div className="space-y-3">
            {analytics.usersByStatus.map((item) => {
              const colors = {
                active: 'bg-green-600',
                suspended: 'bg-red-600',
                inactive: 'bg-gray-600',
                deleted: 'bg-gray-400'
              }
              const color = colors[item.status as keyof typeof colors] || 'bg-gray-600'

              return (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {item.status}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${color} h-2 rounded-full`}
                        style={{
                          width: `${(item.count / analytics.overview.totalUsers) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* User Growth Chart */}
      {analytics.userGrowth.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Registration Trend (Last 7 Days)</h3>
          <div className="space-y-2">
            {analytics.userGrowth.map((item) => (
              <div key={item.date} className="flex items-center gap-4">
                <span className="text-sm text-gray-600 w-32">
                  {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <div className="flex-1 bg-gray-200 rounded-full h-8 relative">
                  <div
                    className="bg-blue-600 h-8 rounded-full flex items-center justify-end pr-3"
                    style={{
                      width: `${Math.max((item.count / Math.max(...analytics.userGrowth.map(g => g.count))) * 100, 5)}%`
                    }}
                  >
                    <span className="text-sm font-semibold text-white">{item.count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
