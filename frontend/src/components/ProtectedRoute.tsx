'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import toast from 'react-hot-toast'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'customer' | 'hotel_owner' | 'restaurant_owner' | 'admin'
  requireAuth?: boolean
}

export default function ProtectedRoute({
  children,
  requiredRole,
  requireAuth = true
}: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      // Check if auth is required and user is not authenticated
      if (requireAuth && !user) {
        toast.error('Please login to access this page')
        router.push('/auth/login')
        return
      }

      // Check if specific role is required
      if (requiredRole && user && user.role !== requiredRole) {
        toast.error('You do not have permission to access this page')
        router.push('/')
        return
      }

      // Check if user is suspended
      if (user && user.status === 'suspended') {
        toast.error('Your account has been suspended')
        router.push('/')
        return
      }
    }
  }, [user, loading, requiredRole, requireAuth, router])

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Don't render children if auth check failed
  if (requireAuth && !user) {
    return null
  }

  if (requiredRole && user && user.role !== requiredRole) {
    return null
  }

  return <>{children}</>
}
