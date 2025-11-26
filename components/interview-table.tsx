"use client"

import { useState } from "react"
import { useInterviewStore } from "@/store/interview-store"
import type { Interview } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { InterviewModal } from "@/components/interview-modal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface InterviewTableProps {
  interviews: Interview[]
}

const resultLabels = {
  pass: "合格",
  fail: "不合格",
  pending: "結果待ち",
}

const resultColors = {
  pass: "text-green-600 bg-green-50",
  fail: "text-red-600 bg-red-50",
  pending: "text-yellow-600 bg-yellow-50",
}

export function InterviewTable({ interviews }: InterviewTableProps) {
  const { deleteInterview } = useInterviewStore()
  const [editingInterview, setEditingInterview] = useState<Interview | undefined>()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const sorted = [...interviews].sort((a, b) => {
    if (a.company !== b.company) {
      return a.company.localeCompare(b.company)
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  const handleEdit = (interview: Interview) => {
    setEditingInterview(interview)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    deleteInterview(id)
    setDeletingId(null)
  }

  if (interviews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">面接情報がまだ登録されていません</p>
        <Button
          onClick={() => {
            setEditingInterview(undefined)
            setIsModalOpen(true)
          }}
        >
          最初の面接情報を追加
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
              <th className="px-4 py-2 text-left text-sm font-medium">会社名</th>
              <th className="px-4 py-2 text-left text-sm font-medium">日付</th>
              <th className="px-4 py-2 text-left text-sm font-medium">結果</th>
              <th className="px-4 py-2 text-left text-sm font-medium">未完了タスク</th>
              <th className="px-4 py-2 text-left text-sm font-medium">所感</th>
              <th className="px-4 py-2 text-left text-sm font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((interview) => (
              <tr key={interview.id} className="border-b hover:bg-muted/50">
                <td className="px-4 py-3 text-sm font-medium">{interview.company}</td>
                <td className="px-4 py-3 text-sm">{interview.date}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${resultColors[interview.result]}`}>
                    {resultLabels[interview.result]}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">{interview.tasks}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{interview.note?.slice(0, 20) || "-"}</td>
                <td className="px-4 py-3 text-sm flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(interview)}>
                    編集
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => setDeletingId(interview.id)}>
                    削除
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <InterviewModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingInterview(undefined)
        }}
        interview={editingInterview}
      />

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>面接情報を削除</AlertDialogTitle>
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
