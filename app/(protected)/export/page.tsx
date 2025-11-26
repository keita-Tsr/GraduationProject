"use client"

import { useEffect, useState } from "react"
import { useInterviewStore } from "@/store/interview-store"
import { useWeeklyStore } from "@/store/weekly-store"
import { generateInterviewsCSV, generateWeeklyCSV, downloadCSV } from "@/utils/csv"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function ExportPage() {
  const { interviews, initialize: initInterviews } = useInterviewStore()
  const { weekly, initialize: initWeekly } = useWeeklyStore()
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    initInterviews()
    initWeekly()
    setMounted(true)
  }, [initInterviews, initWeekly])

  if (!mounted) return null

  const handleExportInterviews = () => {
    if (interviews.length === 0) {
      toast({
        title: "エラー",
        description: "エクスポートするデータがありません",
        variant: "destructive",
      })
      return
    }

    const csv = generateInterviewsCSV(interviews)
    const now = new Date().toISOString().split("T")[0]
    downloadCSV(`interviews_${now}.csv`, csv)

    toast({
      title: "完了",
      description: "面接ログをダウンロードしました",
    })
  }

  const handleExportWeekly = () => {
    if (weekly.length === 0) {
      toast({
        title: "エラー",
        description: "エクスポートするデータがありません",
        variant: "destructive",
      })
      return
    }

    const csv = generateWeeklyCSV(weekly)
    const now = new Date().toISOString().split("T")[0]
    downloadCSV(`weekly_${now}.csv`, csv)

    toast({
      title: "完了",
      description: "週次スコアをダウンロードしました",
    })
  }

  const handleExportBoth = () => {
    if (interviews.length === 0 && weekly.length === 0) {
      toast({
        title: "エラー",
        description: "エクスポートするデータがありません",
        variant: "destructive",
      })
      return
    }

    const now = new Date().toISOString().split("T")[0]

    if (interviews.length > 0) {
      const csv = generateInterviewsCSV(interviews)
      downloadCSV(`interviews_${now}.csv`, csv)
    }

    if (weekly.length > 0) {
      const csv = generateWeeklyCSV(weekly)
      downloadCSV(`weekly_${now}.csv`, csv)
    }

    toast({
      title: "完了",
      description: "すべてのデータをダウンロードしました",
    })
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">CSV出力</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>面接ログ</CardTitle>
            <CardDescription>{interviews.length}件のデータ</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleExportInterviews} disabled={interviews.length === 0} className="w-full">
              ダウンロード
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>週次スコア</CardTitle>
            <CardDescription>{weekly.length}件のデータ</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleExportWeekly} disabled={weekly.length === 0} className="w-full">
              ダウンロード
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>すべてのデータ</CardTitle>
            <CardDescription>合計{interviews.length + weekly.length}件</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleExportBoth}
              disabled={interviews.length === 0 && weekly.length === 0}
              className="w-full"
            >
              ダウンロード
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>CSVフォーマット</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">面接ログ</h3>
            <div className="text-sm bg-muted p-3 rounded font-mono">
              会社名,日付,結果,所感,未完了タスク数,作成日時,更新日時
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              日付はISO形式(YYYY-MM-DD)。結果は「合格」「不合格」「結果待ち」
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">週次スコア</h3>
            <div className="text-sm bg-muted p-3 rounded font-mono">
              週開始日(ISO),ストレス,安心感,達成感,メモ,作成日時,更新日時
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              週開始日はISO形式(YYYY-MM-DD, 月曜日)。各スコアは1～5の数値
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
