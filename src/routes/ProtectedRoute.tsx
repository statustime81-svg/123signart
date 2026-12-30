import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import { checkAdminSession } from '../services/authService'

function ProtectedRoute() {
  const [checking, setChecking] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let active = true

    const verifyAdmin = async () => {
      try {
        const authorised = await checkAdminSession()

        if (active) {
          setIsAdmin(authorised)
        }
      } catch (error) {
        console.error('Admin verification failed:', error)

        if (active) {
          setIsAdmin(false)
        }
      } finally {
        if (active) {
          setChecking(false)
        }
      }
    }

    verifyAdmin()

    return () => {
      active = false
    }
  }, [])

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0D273E] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-[#B88E39] rounded-full animate-spin mx-auto" />

          <p className="text-white/70 text-sm mt-5">
            Verifying admin access...
          </p>
        </div>
      </div>
    )
  }

  return isAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />
}

export default ProtectedRoute