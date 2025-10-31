"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout } = useAuthStore()

  useEffect(() => {
    if (!user) {
      router.push("/")
    }
  }, [user, router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen  from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome to your dashboard</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className=" from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
              <p className="text-sm text-gray-600 mb-2">User ID</p>
              <p className="text-2xl font-bold text-gray-900">{user.id}</p>
            </div>

            <div className=" from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <p className="text-sm text-gray-600 mb-2">Name</p>
              <p className="text-2xl font-bold text-gray-900">{user.name}</p>
            </div>

            <div className=" from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200 md:col-span-2">
              <p className="text-sm text-gray-600 mb-2">Email</p>
              <p className="text-lg font-semibold text-gray-900">{user.email}</p>
            </div>
          </div>

          <Button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  )
}
