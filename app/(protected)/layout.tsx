import type React from "react"
import { AuthGuard } from "@/components/auth-guard"
import { ProtectedLayout } from "@/components/protected-layout"

export default function ProtectedRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <ProtectedLayout>{children}</ProtectedLayout>
    </AuthGuard>
  )
}
