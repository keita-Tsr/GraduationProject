"use client"

import { useEffect, useState } from "react"
import { useInterviewStore } from "@/store/interview-store"
import { Button } from "@/components/ui/button"
import { InterviewModal } from "@/components/interview-modal"
import { InterviewTable } from "@/components/interview-table"

export default function InterviewsPage() {
  const { interviews, initialize } = useInterviewStore()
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
        <h1 className="text-3xl font-bold">面接ログ</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ 新しい面接を追加</Button>
      </div>

      <InterviewTable interviews={interviews} />

      <InterviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
