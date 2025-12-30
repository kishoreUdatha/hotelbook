'use client'

import { UtensilsCrossed } from 'lucide-react'

export default function RestaurantsManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Restaurant Management</h1>
        <p className="text-gray-500 mt-1">Manage all restaurants on the platform</p>
      </div>

      <div className="bg-white rounded-lg shadow p-12 text-center">
        <UtensilsCrossed className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Restaurant Management Coming Soon</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Restaurant management features will be available once the restaurant service is fully implemented.
        </p>
      </div>
    </div>
  )
}
