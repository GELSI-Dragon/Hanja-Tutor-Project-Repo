'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { hanjaData } from '@/data/hanja-data'
import { useProgressStore } from '@/store/progress-store'
import { useLevelStore } from '@/store/level-store'
import { ArrowLeft, CheckCircle, XCircle, RotateCcw, Play } from 'lucide-react'

export default function LearnPage() {
  const router = useRouter()
  const [shuffledHanja, setShuffledHanja] = useState<any[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [filter, setFilter] = useState<'all' | 'unlearned' | 'review'>('all')
  
  const { progress, updateProgress, getProgress, getLearnSession, saveLearnSession, resetAllSessions } = useProgressStore()
  const { selectedLevel, getLevelRange } = useLevelStore()

  // 필터링된 한자 목록 생성 및 랜덤 섞기
  useEffect(() => {
    const levelRange = getLevelRange(selectedLevel || 'jun4')
    
    const filtered = hanjaData.filter((hanja) => {
      // 급수 필터링: 선택한 급수에 해당하는 한자만 포함
      if (hanja.level !== levelRange) return false
      
      const prog = getProgress(hanja.id)
      if (filter === 'unlearned') return prog.masteryLevel === 0
      if (filter === 'review') return prog.masteryLevel > 0 && prog.masteryLevel < 5
      return true
    })
    
    // 랜덤으로 섞기
    const shuffled = [...filtered].sort(() => Math.random() - 0.5)
    setShuffledHanja(shuffled)
    
    // 처음부터 시작 (자동 복원하지 않음)
    setCurrentIndex(0)
  }, [filter, selectedLevel, getProgress, getLearnSession, getLevelRange, updateProgress])

  const currentHanja = shuffledHanja[currentIndex]
  const currentProgress = currentHanja ? getProgress(currentHanja.id) : null
  
  // 안전성 체크
  if (!currentHanja) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl">한자 데이터를 불러올 수 없습니다.</div>
      </div>
    )
  }

  const handleAnswer = (correct: boolean) => {
    if (!currentHanja) return
    
    updateProgress(currentHanja.id, correct)
    setShowAnswer(false)
    
    // 현재 세션 저장 (필터 + 급수 조합)
    const sessionKey = `${filter}_${selectedLevel || 'jun4'}`
    const currentSession = shuffledHanja.slice(currentIndex).map(h => h.id)
    saveLearnSession(sessionKey, currentSession)
    
    // 다음 한자로 이동
    setTimeout(() => {
      if (currentIndex < shuffledHanja.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        setCurrentIndex(0)
        // 세션 완료 시 초기화
        saveLearnSession(filter, [])
      }
    }, 500)
  }

  const handleReset = () => {
    // 모든 필터의 학습 세션 초기화
    resetAllSessions()
    setCurrentIndex(0)
    setShowAnswer(false)
    // 다시 섞기
    const levelRange = getLevelRange(selectedLevel || 'jun4')
    const filtered = hanjaData.filter((hanja) => {
      if (hanja.level !== levelRange) return false
      const prog = getProgress(hanja.id)
      if (filter === 'unlearned') return prog.masteryLevel === 0
      if (filter === 'review') return prog.masteryLevel > 0 && prog.masteryLevel < 5
      return true
    })
    const shuffled = [...filtered].sort(() => Math.random() - 0.5)
    setShuffledHanja(shuffled)
  }

  const handleContinue = () => {
    // 저장된 세션 복원 (필터 + 급수 조합)
    const sessionKey = `${filter}_${selectedLevel || 'jun4'}`
    const savedSession = getLearnSession(sessionKey)
    if (savedSession && savedSession.length > 0) {
      const validSession = savedSession.filter(id => 
        shuffledHanja.some(h => h.id === id)
      )
      if (validSession.length > 0) {
        const savedIndex = shuffledHanja.findIndex(h => h.id === validSession[0])
        if (savedIndex !== -1) {
          setCurrentIndex(savedIndex)
          setShowAnswer(false)
        } else {
          alert('저장된 학습 세션이 없습니다.')
        }
      } else {
        alert('저장된 학습 세션이 없습니다.')
      }
    } else {
      alert('저장된 학습 세션이 없습니다.')
    }
  }

  if (!currentHanja || shuffledHanja.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl">로딩 중...</div>
      </div>
    )
  }

  const progressPercentage = ((currentIndex + 1) / shuffledHanja.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>돌아가기</span>
            </button>

            <div className="flex gap-2">
              <button
                onClick={handleContinue}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>이어하기</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>초기화</span>
              </button>
            </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              전체
            </button>
            <button
              onClick={() => setFilter('unlearned')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'unlearned'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              미학습
            </button>
            <button
              onClick={() => setFilter('review')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'review'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              복습
            </button>
          </div>
        </div>

        {/* 진행 상황 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              {currentIndex + 1} / {shuffledHanja.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* 학습 카드 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-12">
            <div className="text-center mb-8">
              <div className="text-9xl font-bold text-gray-900 mb-6">
                {currentHanja.character}
              </div>
              
              {showAnswer ? (
                <div className="space-y-4">
                  <div className="text-3xl font-semibold text-primary-600">
                    {currentHanja.meaning}
                  </div>
                  <div className="text-2xl text-gray-600">
                    음: {currentHanja.pronunciation}
                  </div>
                  <div className="text-lg text-gray-500">
                    획수: {currentHanja.strokeCount}획
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAnswer(true)}
                  className="px-8 py-4 bg-primary-600 text-white rounded-lg text-xl font-semibold hover:bg-primary-700 transition-colors"
                >
                  정답 보기
                </button>
              )}
            </div>

            {/* 숙달도 표시 */}
            {currentProgress && (
              <div className="mb-8 text-center">
                <div className="text-sm text-gray-600 mb-2">숙달도</div>
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`w-8 h-8 rounded ${
                        level <= currentProgress.masteryLevel
                          ? 'bg-primary-600'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-sm text-gray-500 mt-2">
                  학습 횟수: {currentProgress.reviewCount}회 | 
                  정답: {currentProgress.correctCount}회 | 
                  오답: {currentProgress.incorrectCount}회
                </div>
              </div>
            )}

            {showAnswer && (
              <div className="flex gap-4">
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-red-500 text-white rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                  모르겠어요
                </button>
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-white rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  <CheckCircle className="w-6 h-6" />
                  알아요
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 학습 통계 */}
        <div className="max-w-2xl mx-auto mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">전체 학습 통계</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">
                {Object.values(progress).filter(p => p.masteryLevel === 5).length}
              </div>
              <div className="text-sm text-gray-600">완전 숙달</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {Object.values(progress).filter(p => p.masteryLevel > 0 && p.masteryLevel < 5).length}
              </div>
              <div className="text-sm text-gray-600">학습 중</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-600">
                {hanjaData.length - Object.keys(progress).length}
              </div>
              <div className="text-sm text-gray-600">미학습</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
