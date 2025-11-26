"use client"

import { useState } from "react"
import { useWeeklyStore } from "@/store/weekly-store"
import type { Weekly } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { WeeklyModal } from "@/components/weekly-modal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface WeeklyTableProps {
  weekly: Weekly[]
}

export function WeeklyTable({ weekly }: WeeklyTableProps) {
  const { deleteWeekly } = useWeeklyStore()
  const [editingWeekly, setEditingWeekly] = useState<Weekly | undefined>()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const sorted = [...weekly].sort((a, b) => new Date(b.weekStartISO).getTime() - new Date(a.weekStartISO).getTime())

  const handleEdit = (week: Weekly) => {
    setEditingWeekly(week)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    deleteWeekly(id)
    setDeletingId(null)
  }

  if (weekly.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">週次スコアがまだ登録されていません</p>
        <Button
          onClick={() => {
            setEditingWeekly(undefined)
            setIsModalOpen(true)
          }}
        >
          最初のスコアを追加
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted">
              <th className="px-4 py-2 text-left text-sm font-medium">週開始日</th>
              <th className="px-4 py-2 text-center text-sm font-medium">ストレス</th>
              <th className="px-4 py-2 text-center text-sm font-medium">安心感</th>
              <th className="px-4 py-2 text-center text-sm font-medium">達成感</th>
              <th className="px-4 py-2 text-left text-sm font-medium">メモ</th>
              <th className="px-4 py-2 text-left text-sm font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((week) => (
              <tr key={week.id} className="border-b hover:bg-muted/50">
                <td className="px-4 py-3 text-sm font-medium">{week.weekStartISO}</td>
                <td className="px-4 py-3 text-sm text-center">{week.stress}</td>
                <td className="px-4 py-3 text-sm text-center">{week.safety}</td>
                <td className="px-4 py-3 text-sm text-center">{week.achievement}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{week.memo?.slice(0, 20) || "-"}</td>
                <td className="px-4 py-3 text-sm flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(week)}>
                    編集
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => setDeletingId(week.id)}>
                    削除
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <WeeklyModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingWeekly(undefined)
        }}
        weekly={editingWeekly}
      />

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>週次スコアを削除</AlertDialogTitle>
            <AlertDialogDescription>この操作は取り消せません。本当に削除しますか？</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogCancel>キャンセル</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => deletingId && handleDelete(deletingId)}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            削除
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
