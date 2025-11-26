"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { isLoggedIn, rehydrate } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    rehydrate()
    setMounted(true)
  }, [rehydrate])

  useEffect(() => {
    if (!mounted) return
    const isProtected =
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/interviews") ||
      pathname.startsWith("/weekly") ||
      pathname.startsWith("/export")
    if (isProtected && !isLoggedIn) {
      router.push("/login")
    }
  }, [pathname, isLoggedIn, mounted, router])

  if (!mounted) return null
  return <>{children}</>
}
