"use client"

import type React from "react"

import { useState } from "react"
import { useWeeklyStore } from "@/store/weekly-store"
import type { Weekly } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

interface WeeklyModalProps {
  isOpen: boolean
  onClose: () => void
  weekly?: Weekly
}

export function WeeklyModal({ isOpen, onClose, weekly }: WeeklyModalProps) {
  const { addWeekly, updateWeekly } = useWeeklyStore()
  const { toast } = useToast()
  const [weekStartISO, setWeekStartISO] = useState(weekly?.weekStartISO || "")
  const [stress, setStress] = useState(weekly?.stress.toString() || "3")
  const [safety, setSafety] = useState(weekly?.safety.toString() || "3")
  const [achievement, setAchievement] = useState(weekly?.achievement.toString() || "3")
  const [memo, setMemo] = useState(weekly?.memo || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!weekStartISO) {
      toast({
        title: "エラー",
        description: "週開始日は必須です",
        variant: "destructive",
      })
      return
    }

    const stressNum = Math.min(Math.max(Number.parseInt(stress) || 3, 1), 5)
    const safetyNum = Math.min(Math.max(Number.parseInt(safety) || 3, 1), 5)
    const achievementNum = Math.min(Math.max(Number.parseInt(achievement) || 3, 1), 5)
    const now = new Date().toISOString()

    if (weekly) {
      updateWeekly(weekly.id, {
        weekStartISO,
        stress: stressNum,
        safety: safetyNum,
        achievement: achievementNum,
        memo,
        updatedAt: now,
      })
      toast({
        title: "更新完了",
        description: "週次スコアを更新しました",
      })
    } else {
      const newWeekly: Weekly = {
        id: Math.random().toString(36).slice(2),
        weekStartISO,
        stress: stressNum,
        safety: safetyNum,
        achievement: achievementNum,
        memo,
        createdAt: now,
        updatedAt: now,
      }
      addWeekly(newWeekly)
      toast({
        title: "追加完了",
        description: "新しい週次スコアを追加しました",
      })
    }

    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{weekly ? "週次スコアを編集" : "新しい週次スコアを追加"}</DialogTitle>
          <DialogDescription>この週のスコアとメモを入力してください</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="weekStart" className="block text-sm font-medium mb-1">
              週開始日(月曜日) <span className="text-red-500">*</span>
            </label>
            <Input id="weekStart" type="date" value={weekStartISO} onChange={(e) => setWeekStartISO(e.target.value)} />
          </div>

          <div>
            <label htmlFor="stress" className="block text-sm font-medium mb-1">
              ストレス (1-5) : {stress}
            </label>
            <Input
              id="stress"
              type="range"
              min="1"
              max="5"
              value={stress}
              onChange={(e) => setStress(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="safety" className="block text-sm font-medium mb-1">
              安心感 (1-5) : {safety}
            </label>
            <Input
              id="safety"
              type="range"
              min="1"
              max="5"
              value={safety}
              onChange={(e) => setSafety(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="achievement" className="block text-sm font-medium mb-1">
              達成感 (1-5) : {achievement}
            </label>
            <Input
              id="achievement"
              type="range"
              min="1"
              max="5"
              value={achievement}
              onChange={(e) => setAchievement(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="memo" className="block text-sm font-medium mb-1">
              メモ
            </label>
            <textarea
              id="memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="この週の感想を入力..."
              className="w-full px-3 py-2 border border-input rounded-md text-sm"
              rows={4}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              キャンセル
            </Button>
            <Button type="submit">{weekly ? "更新" : "追加"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
