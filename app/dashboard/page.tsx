'use client'

import { useRouter } from 'next/navigation'
import { useProgressStore } from '@/store/progress-store'
import { hanjaData } from '@/data/hanja-data'
import { ArrowLeft, BarChart3, Award, Target, TrendingUp, ClipboardCheck, RotateCcw } from 'lucide-react'
import { useLevelStore } from '@/store/level-store'

export default function DashboardPage() {
  const router = useRouter()
  const { progress, examResults, resetExamResults } = useProgressStore()
  const { getLevelName } = useLevelStore()

  const totalHanja = hanjaData.length
  const masteredCount = Object.values(progress).filter(p => p.masteryLevel === 5).length
  const learningCount = Object.values(progress).filter(p => p.masteryLevel > 0 && p.masteryLevel < 5).length
  const unlearnedCount = totalHanja - Object.keys(progress).length
  
  const totalReviews = Object.values(progress).reduce((sum, p) => sum + p.reviewCount, 0)
  const totalCorrect = Object.values(progress).reduce((sum, p) => sum + p.correctCount, 0)
  const accuracy = totalReviews > 0 ? (totalCorrect / totalReviews) * 100 : 0

  const completionPercentage = (masteredCount / totalHanja) * 100

  // 시험 통계
  const examTotal = examResults.reduce((sum, r) => sum + r.total, 0)
  const examCorrect = examResults.reduce((sum, r) => sum + r.correct, 0)
  const examAccuracy = examTotal > 0 ? (examCorrect / examTotal) * 100 : 0
  const recentExams = examResults.slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>돌아가기</span>
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900">학습 대시보드</h1>
        </div>

        {/* 전체 진행 상황 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-8 h-8 text-primary-600" />
            <h2 className="text-2xl font-semibold">전체 진행 상황</h2>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg">완료율</span>
              <span className="text-2xl font-bold text-primary-600">
                {completionPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-primary-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {masteredCount}
              </div>
              <div className="text-sm text-gray-600">완전 숙달</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-4xl font-bold text-yellow-600 mb-2">
                {learningCount}
              </div>
              <div className="text-sm text-gray-600">학습 중</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-4xl font-bold text-gray-600 mb-2">
                {unlearnedCount}
              </div>
              <div className="text-sm text-gray-600">미학습</div>
            </div>
          </div>
        </div>

        {/* 학습 통계 */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-8 h-8 text-primary-600" />
              <h2 className="text-2xl font-semibold">학습 통계</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">총 학습 횟수</span>
                <span className="text-2xl font-bold text-gray-900">{totalReviews}회</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">정답 횟수</span>
                <span className="text-2xl font-bold text-green-600">{totalCorrect}회</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">정답률</span>
                <span className="text-2xl font-bold text-primary-600">
                  {accuracy.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-primary-600" />
              <h2 className="text-2xl font-semibold">성취도</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">숙달도 5단계</span>
                  <span className="text-lg font-semibold">
                    {Object.values(progress).filter(p => p.masteryLevel === 5).length}개
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">숙달도 4단계</span>
                  <span className="text-lg font-semibold">
                    {Object.values(progress).filter(p => p.masteryLevel === 4).length}개
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">숙달도 3단계</span>
                  <span className="text-lg font-semibold">
                    {Object.values(progress).filter(p => p.masteryLevel === 3).length}개
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">숙달도 2단계</span>
                  <span className="text-lg font-semibold">
                    {Object.values(progress).filter(p => p.masteryLevel === 2).length}개
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">숙달도 1단계</span>
                  <span className="text-lg font-semibold">
                    {Object.values(progress).filter(p => p.masteryLevel === 1).length}개
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 시험 통계 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="w-8 h-8 text-indigo-600" />
              <h2 className="text-2xl font-semibold">시험 통계</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push('/exam')}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                시험 보러가기
              </button>
              <button
                onClick={resetExamResults}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                <RotateCcw className="w-4 h-4" />
                시험 기록 초기화
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">총 문항</div>
              <div className="text-2xl font-bold text-gray-900">{examTotal}개</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">총 정답</div>
              <div className="text-2xl font-bold text-green-600">{examCorrect}개</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">평균 정답률</div>
              <div className="text-2xl font-bold text-indigo-600">{examAccuracy.toFixed(1)}%</div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">최근 시험 기록</h3>
              <span className="text-sm text-gray-500">최대 5개 표시</span>
            </div>

            {recentExams.length === 0 ? (
              <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                아직 시험 기록이 없습니다. “시험 모드”에서 훈음 입력/한자 쓰기 시험을 진행해보세요.
              </div>
            ) : (
              <div className="overflow-auto">
                <table className="min-w-[800px] w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">일시</th>
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">급수</th>
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">모드</th>
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">페이지</th>
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">점수</th>
                      <th className="text-left text-xs font-semibold text-gray-600 p-3 border-b">정답률</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentExams.map((r) => (
                      <tr key={r.id} className="hover:bg-gray-50">
                        <td className="p-3 border-b text-sm text-gray-700">
                          {new Date(r.createdAt).toLocaleString()}
                        </td>
                        <td className="p-3 border-b text-sm text-gray-700">
                          {getLevelName(
                            r.level === 5 ? 'level8' : r.level === 4 ? 'level7' : r.level === 3 ? 'jun6' : r.level === 2 ? 'jun5' : 'jun4'
                          )}
                        </td>
                        <td className="p-3 border-b text-sm text-gray-700">
                          {r.mode === 'hunEumInput' ? '훈음 입력' : '한자 쓰기'}
                        </td>
                        <td className="p-3 border-b text-sm text-gray-700">
                          {(r.pageIndex ?? 0) + 1} / {Math.max(1, Math.ceil((r.mode ? (r.level === 5 ? 50 : r.level === 4 ? 150 : r.level === 3 ? 225 : r.level === 2 ? 400 : 750) : 0) / (r.pageSize || 100)))}
                        </td>
                        <td className="p-3 border-b text-sm text-gray-700">
                          {r.correct} / {r.total}
                        </td>
                        <td className="p-3 border-b text-sm font-semibold text-indigo-700">
                          {r.accuracy.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* 빠른 액션 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6">빠른 액션</h2>
          
          <div className="grid md:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/learn')}
              className="p-6 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-left"
            >
              <TrendingUp className="w-8 h-8 text-primary-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2">학습하기</h3>
              <p className="text-sm text-gray-600">
                새로운 한자를 학습하거나 복습하세요
              </p>
            </button>

            <button
              onClick={() => router.push('/quiz')}
              className="p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
            >
              <BarChart3 className="w-8 h-8 text-green-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2">퀴즈 풀기</h3>
              <p className="text-sm text-gray-600">
                랜덤 퀴즈로 학습 내용을 확인하세요
              </p>
            </button>

            <button
              onClick={() => router.push('/exam')}
              className="p-6 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors text-left"
            >
              <ClipboardCheck className="w-8 h-8 text-indigo-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2">시험 모드</h3>
              <p className="text-sm text-gray-600">
                훈음 입력/한자 쓰기 시험으로 진단하세요
              </p>
            </button>

            <button
              onClick={() => router.push('/')}
              className="p-6 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors text-left"
            >
              <Award className="w-8 h-8 text-yellow-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2">홈으로</h3>
              <p className="text-sm text-gray-600">
                메인 페이지로 돌아가기
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
