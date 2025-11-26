"use client"

import { useEffect } from "react"
import { useInterviewStore } from "@/store/interview-store"
import { useWeeklyStore } from "@/store/weekly-store"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardChart } from "@/components/dashboard-chart"

export default function DashboardPage() {
  const { initialize: initInterviews } = useInterviewStore()
  const { initialize: initWeekly } = useWeeklyStore()

  useEffect(() => {
    // Removed automatic test data generation
    initInterviews()
    initWeekly()
  }, [initInterviews, initWeekly])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">ダッシュボード</h1>
      <DashboardStats />
      <DashboardChart />
    </div>
  )
}
