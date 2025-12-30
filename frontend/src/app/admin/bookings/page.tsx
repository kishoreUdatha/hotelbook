'use client'

import { Calendar } from 'lucide-react'

export default function BookingsManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Booking Oversight</h1>
        <p className="text-gray-500 mt-1">Monitor and manage all bookings on the platform</p>
      </div>

      <div className="bg-white rounded-lg shadow p-12 text-center">
        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Booking Management Coming Soon</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Booking oversight and management features will be available once the booking service is fully implemented.
        </p>
      </div>
    </div>
  )
}
