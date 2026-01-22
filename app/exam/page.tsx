'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { hanjaData } from '@/data/hanja-data'
import { useLevelStore } from '@/store/level-store'
import { useProgressStore } from '@/store/progress-store'
import type { ExamMode, ExamResult } from '@/types/hanja'
import { ArrowLeft, CheckCircle2, Eraser, FileText, Pencil, Save } from 'lucide-react'

type HunEumAnswerState = Record<number, string>
type WriteSelfGradeState = Record<number, boolean>

function normalizeHunEum(s: string) {
  return (s || '')
    .trim()
    .replace(/\s+/g, '') // 공백 제거
    .replace(/[()·.,/\\\-]/g, '') // 흔한 구분기호 제거
}

function makeResultId() {
  // 브라우저 환경에서 안전한 ID 생성
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-expect-error - TS lib 환경에 따라 randomUUID 타입이 없을 수 있음
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function HanjaCanvas({
  size = 72,
  onClear,
}: {
  size?: number
  onClear?: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef(false)
  const lastRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    // 흰 배경
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.strokeStyle = '#111827'
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [])

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current
    if (!c) return
    drawingRef.current = true
    lastRef.current = getPoint(e)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const p = getPoint(e)
    const last = lastRef.current
    if (!last) {
      lastRef.current = p
      return
    }
    ctx.beginPath()
    ctx.moveTo(last.x, last.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    lastRef.current = p
  }

  const onPointerUp = () => {
    drawingRef.current = false
    lastRef.current = null
  }

  const clear = () => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, c.width, c.height)
    onClear?.()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="border border-gray-300 rounded bg-white touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
      />
      <button
        type="button"
        onClick={clear}
        className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded border border-gray-300 hover:bg-gray-50"
      >
        <Eraser className="w-3 h-3" />
        지우기
      </button>
    </div>
  )
}

export default function ExamPage() {
  const router = useRouter()
  const { selectedLevel, getLevelRange, getLevelName } = useLevelStore()
  const { addExamResult } = useProgressStore()

  const [mode, setMode] = useState<ExamMode>('hunEumInput')
  const [pageIndex, setPageIndex] = useState(0)
  const pageSize = 100

  const levelNumber = getLevelRange(selectedLevel || 'jun4')
  const levelName = getLevelName(selectedLevel || 'jun4')

  const levelHanja = useMemo(() => {
    return hanjaData.filter((h) => h.level === levelNumber)
  }, [levelNumber])

  const totalPages = Math.max(1, Math.ceil(levelHanja.length / pageSize))
  const pageItems = useMemo(() => {
    const start = pageIndex * pageSize
    return levelHanja.slice(start, start + pageSize)
  }, [levelHanja, pageIndex])

  useEffect(() => {
    // 급수/데이터가 바뀌면 페이지 인덱스 보정
    setPageIndex((p) => Math.min(p, totalPages - 1))
  }, [totalPages])

  // 답안 상태
  const [hunEumAnswers, setHunEumAnswers] = useState<HunEumAnswerState>({})
  const [submitted, setSubmitted] = useState(false)
  const [autoScore, setAutoScore] = useState<{ correct: number; total: number } | null>(null)
  const [selfGrades, setSelfGrades] = useState<WriteSelfGradeState>({})

  const resetPageState = () => {
    setHunEumAnswers({})
    setSubmitted(false)
    setAutoScore(null)
    setSelfGrades({})
  }

  useEffect(() => {
    resetPageState()
  }, [mode, pageIndex, levelNumber])

  const submitHunEum = () => {
    const results = pageItems.map((h) => {
      const expected = normalizeHunEum(`${h.meaning} ${h.pronunciation}`)
      const user = normalizeHunEum(hunEumAnswers[h.id] || '')
      const correct = user.length > 0 && user === expected
      return { hanjaId: h.id, correct, userAnswer: hunEumAnswers[h.id] || '' }
    })
    const correctCount = results.filter((r) => r.correct).length
    const result: ExamResult = {
      id: makeResultId(),
      createdAt: new Date().toISOString(),
      level: levelNumber,
      mode: 'hunEumInput',
      total: results.length,
      correct: correctCount,
      accuracy: results.length ? (correctCount / results.length) * 100 : 0,
      pageSize,
      pageIndex,
      items: results,
    }
    addExamResult(result)
    setSubmitted(true)
    setAutoScore({ correct: correctCount, total: results.length })
  }

  const submitWrite = () => {
    // 그리기는 자동 채점이 불가능하므로, 정답 표시 + 사용자가 체크로 자체 채점
    setSubmitted(true)
  }

  const saveSelfGradedWrite = () => {
    const results = pageItems.map((h) => {
      const correct = !!selfGrades[h.id]
      return { hanjaId: h.id, correct }
    })
    const correctCount = results.filter((r) => r.correct).length
    const result: ExamResult = {
      id: makeResultId(),
      createdAt: new Date().toISOString(),
      level: levelNumber,
      mode: 'hanjaWrite',
      total: results.length,
      correct: correctCount,
      accuracy: results.length ? (correctCount / results.length) * 100 : 0,
      pageSize,
      pageIndex,
      items: results,
    }
    addExamResult(result)
    // 저장 완료 표시
    setAutoScore({ correct: correctCount, total: results.length })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>홈으로</span>
          </button>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">시험 모드</h1>
              <p className="text-gray-600 mt-1">
                급수: <span className="font-semibold">{levelName}</span> · 1페이지 {pageSize}자 표
              </p>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
            >
              <FileText className="w-5 h-5" />
              내 통계
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setMode('hunEumInput')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  mode === 'hunEumInput'
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                훈음 입력 시험
              </button>
              <button
                onClick={() => setMode('hanjaWrite')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  mode === 'hanjaWrite'
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                한자 쓰기(그리기) 시험
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setPageIndex((p) => Math.max(0, p - 1))
                }}
                disabled={pageIndex === 0}
                className="px-3 py-2 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-50"
              >
                이전
              </button>
              <div className="text-sm text-gray-700">
                {pageIndex + 1} / {totalPages}
              </div>
              <button
                onClick={() => {
                  setPageIndex((p) => Math.min(totalPages - 1, p + 1))
                }}
                disabled={pageIndex >= totalPages - 1}
                className="px-3 py-2 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-50"
              >
                다음
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
            <div className="text-sm text-gray-600">
              {mode === 'hunEumInput' ? (
                <span>
                  **한자**를 보고 <span className="font-semibold">훈+음</span>을 입력하세요 (예: <span className="font-semibold">가르칠 교</span>)
                </span>
              ) : (
                <span>
                  **훈+음**을 보고 <span className="font-semibold">한자를 마우스로 그리세요</span> (자동 채점 불가 → 제출 후 자체 채점)
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {autoScore && (
                <span className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded bg-green-50 text-green-700 border border-green-200">
                  <CheckCircle2 className="w-4 h-4" />
                  {autoScore.correct} / {autoScore.total} ({((autoScore.correct / autoScore.total) * 100).toFixed(1)}%)
                </span>
              )}
              <button
                onClick={resetPageState}
                className="px-3 py-2 rounded border border-gray-300 hover:bg-gray-50"
              >
                이 페이지 초기화
              </button>
            </div>
          </div>

          <div className="overflow-auto">
            <table className="min-w-[900px] w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">#</th>
                  <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">
                    {mode === 'hunEumInput' ? '한자' : '훈음'}
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">
                    {mode === 'hunEumInput' ? '입력(훈음)' : '쓰기(그리기)'}
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">
                    {mode === 'hunEumInput' ? '채점' : submitted ? '정답/자체 채점' : '제출 후 확인'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((h, idx) => {
                  const rowNo = pageIndex * pageSize + idx + 1
                  if (mode === 'hunEumInput') {
                    const expected = normalizeHunEum(`${h.meaning} ${h.pronunciation}`)
                    const user = normalizeHunEum(hunEumAnswers[h.id] || '')
                    const correct = submitted && user.length > 0 && user === expected
                    const wrong = submitted && user.length > 0 && user !== expected
                    return (
                      <tr key={h.id} className="hover:bg-gray-50">
                        <td className="p-3 border-b text-sm text-gray-600">{rowNo}</td>
                        <td className="p-3 border-b">
                          <span className="text-2xl font-semibold">{h.character}</span>
                        </td>
                        <td className="p-3 border-b">
                          <input
                            value={hunEumAnswers[h.id] || ''}
                            onChange={(e) =>
                              setHunEumAnswers((prev) => ({ ...prev, [h.id]: e.target.value }))
                            }
                            disabled={submitted}
                            placeholder="예: 가르칠 교"
                            className="w-full max-w-md px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:bg-gray-100"
                          />
                        </td>
                        <td className="p-3 border-b">
                          {!submitted ? (
                            <span className="text-xs text-gray-500">제출 후 자동 채점</span>
                          ) : correct ? (
                            <span className="text-sm font-semibold text-green-700">정답</span>
                          ) : wrong ? (
                            <div className="text-sm">
                              <div className="font-semibold text-red-700">오답</div>
                              <div className="text-xs text-gray-600 mt-1">
                                정답: {h.meaning} {h.pronunciation}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-500">미입력</span>
                          )}
                        </td>
                      </tr>
                    )
                  }

                  // hanjaWrite
                  return (
                    <tr key={h.id} className="hover:bg-gray-50">
                      <td className="p-3 border-b text-sm text-gray-600">{rowNo}</td>
                      <td className="p-3 border-b">
                        <div className="text-sm font-semibold text-gray-900">
                          {h.meaning} {h.pronunciation}
                        </div>
                      </td>
                      <td className="p-3 border-b">
                        <div className="flex items-center gap-3">
                          <HanjaCanvas />
                          <div className="text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Pencil className="w-3 h-3" />
                              마우스로 그리기
                            </div>
                            <div className="mt-1">터치도 지원</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 border-b">
                        {!submitted ? (
                          <span className="text-xs text-gray-500">제출 후 정답 표시</span>
                        ) : (
                          <div className="flex items-center gap-3">
                            <div className="text-2xl font-semibold">{h.character}</div>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                checked={!!selfGrades[h.id]}
                                onChange={(e) =>
                                  setSelfGrades((prev) => ({ ...prev, [h.id]: e.target.checked }))
                                }
                              />
                              맞음(자체 채점)
                            </label>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-600">
              {mode === 'hunEumInput' ? (
                <span>제출하면 자동 채점 후 결과가 “내 통계”에 저장됩니다.</span>
              ) : submitted ? (
                <span>체크를 끝낸 뒤 “채점 저장”을 누르면 결과가 “내 통계”에 저장됩니다.</span>
              ) : (
                <span>제출 후 정답을 보고 체크로 자체 채점합니다.</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {mode === 'hunEumInput' ? (
                <button
                  onClick={submitHunEum}
                  disabled={submitted}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  제출 & 자동 채점
                </button>
              ) : !submitted ? (
                <button
                  onClick={submitWrite}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-600 text-white hover:bg-primary-700"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  제출(정답 표시)
                </button>
              ) : (
                <button
                  onClick={saveSelfGradedWrite}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  <Save className="w-5 h-5" />
                  채점 저장
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

