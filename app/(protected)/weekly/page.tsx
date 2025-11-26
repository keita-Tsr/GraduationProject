"use client"

import { useEffect, useState } from "react"
import { useWeeklyStore } from "@/store/weekly-store"
import { Button } from "@/components/ui/button"
import { WeeklyModal } from "@/components/weekly-modal"
import { WeeklyTable } from "@/components/weekly-table"

export default function WeeklyPage() {
  const { weekly, initialize } = useWeeklyStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    initialize()
    setMounted(true)
  }, [initialize])

  if (!mounted) return null

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">週次スコア</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ 新しいスコアを追加</Button>
      </div>

      <WeeklyTable weekly={weekly} />

      <WeeklyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
