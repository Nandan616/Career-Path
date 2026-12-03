"use client"

import { Button } from "@/components/ui/button"
import { GraduationCap, LogOut, User } from "lucide-react"
import { useCurrentUser } from "@/components/auth/auth-guard"
import { useRouter } from "next/navigation"

export function DashboardHeader() {
  const user = useCurrentUser()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  return (
    <header className="glass">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-primary drop-shadow-sm" />
          <span className="text-xl font-bold tracking-tight">CareerPath</span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span className="text-sm font-medium">{user?.name}</span>
          </div>
          <Button variant="ghost" size="sm" className="hover:bg-primary/10" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}