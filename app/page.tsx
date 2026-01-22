'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, BarChart3, Target, Award, ClipboardCheck } from 'lucide-react'
import { useLevelStore, HanjaLevel } from '@/store/level-store'

export default function Home() {
  const router = useRouter()
  const { selectedLevel, setLevel } = useLevelStore()
  const [showLevelSelect, setShowLevelSelect] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            한자 교육 튜터링
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            한국어문회 한자능력검정시험
          </p>
          <div className="mb-4">
            <button
              onClick={() => setShowLevelSelect(!showLevelSelect)}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {selectedLevel === 'level8' ? '8급 (50자)' : selectedLevel === 'level7' ? '7급 (150자)' : selectedLevel === 'jun6' ? '준6급 (225자)' : selectedLevel === 'jun5' ? '준5급 (400자)' : '준4급 (750자)'} ▼
            </button>
            {showLevelSelect && (
              <div className="mt-2 bg-white rounded-lg shadow-lg p-4 inline-block">
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setLevel('level8')
                      setShowLevelSelect(false)
                    }}
                    className={`block w-full text-left px-4 py-2 rounded ${
                      selectedLevel === 'level8' ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    8급 (50자)
                  </button>
                  <button
                    onClick={() => {
                      setLevel('level7')
                      setShowLevelSelect(false)
                    }}
                    className={`block w-full text-left px-4 py-2 rounded ${
                      selectedLevel === 'level7' ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    7급 (150자)
                  </button>
                  <button
                    onClick={() => {
                      setLevel('jun6')
                      setShowLevelSelect(false)
                    }}
                    className={`block w-full text-left px-4 py-2 rounded ${
                      selectedLevel === 'jun6' ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    준6급 (225자)
                  </button>
                  <button
                    onClick={() => {
                      setLevel('jun5')
                      setShowLevelSelect(false)
                    }}
                    className={`block w-full text-left px-4 py-2 rounded ${
                      selectedLevel === 'jun5' ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    준5급 (400자)
                  </button>
                  <button
                    onClick={() => {
                      setLevel('jun4')
                      setShowLevelSelect(false)
                    }}
                    className={`block w-full text-left px-4 py-2 rounded ${
                      selectedLevel === 'jun4' ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    준4급 (750자)
                  </button>
                </div>
              </div>
            )}
          </div>
          <p className="text-lg text-gray-500">
            체계적인 학습으로 한자를 마스터하세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <BookOpen className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">750개 한자</h3>
            <p className="text-gray-600">
              준4급 배정한자 750자를 체계적으로 학습
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <BarChart3 className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">학습 추적</h3>
            <p className="text-gray-600">
              개인별 학습 진행 상황을 실시간으로 추적
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <Target className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">퀴즈 시스템</h3>
            <p className="text-gray-600">
              다양한 퀴즈로 학습 내용을 확인하고 복습
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <Award className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">성취 시스템</h3>
            <p className="text-gray-600">
              학습 목표 달성 시 성취 배지 획득
            </p>
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push('/learn')}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              학습 시작하기
            </button>
            <button
              onClick={() => router.push('/quiz')}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              퀴즈 풀기
            </button>
            <button
              onClick={() => router.push('/exam')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              시험 모드
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              내 통계
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
