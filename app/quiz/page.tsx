'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { hanjaData } from '@/data/hanja-data'
import { useProgressStore } from '@/store/progress-store'
import { useLevelStore } from '@/store/level-store'
import { QuizQuestion } from '@/types/hanja'
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react'

type QuestionType = 'meaning' | 'pronunciation' | 'character' | 'subjective'

export default function QuizPage() {
  const router = useRouter()
  const [quizCount, setQuizCount] = useState<10 | 20 | 30 | null>(null)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [subjectiveAnswer, setSubjectiveAnswer] = useState<string>('')
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  
  const { updateProgress } = useProgressStore()
  const { selectedLevel, getLevelRange } = useLevelStore()

  const generateQuestions = (count: number) => {
    const levelRange = getLevelRange(selectedLevel || 'jun4')
    
    // 선택한 급수에 해당하는 한자만 필터링
    const levelFiltered = hanjaData.filter(hanja => hanja.level === levelRange)
    
    // 랜덤으로 문제 생성
    const shuffled = [...levelFiltered].sort(() => Math.random() - 0.5).slice(0, count)
    
    const quizQuestions = shuffled.map((hanja, index) => {
      const questionTypes: QuestionType[] = ['meaning', 'pronunciation', 'character', 'subjective']
      const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)]
      
      // 오답 생성 (같은 급수 내에서만)
      const wrongAnswers = levelFiltered
        .filter(h => h.id !== hanja.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
      
      let question = ''
      let correctAnswer = ''
      let options: string[] = []
      
      switch (questionType) {
        case 'meaning':
          question = `'${hanja.character}'의 뜻은?`
          correctAnswer = hanja.meaning
          options = [hanja.meaning, ...wrongAnswers.map(h => h.meaning)]
          break
        case 'pronunciation':
          question = `'${hanja.character}'의 음은?`
          correctAnswer = hanja.pronunciation
          options = [hanja.pronunciation, ...wrongAnswers.map(h => h.pronunciation)]
          break
        case 'character':
          question = `'${hanja.meaning}'의 한자는?`
          correctAnswer = hanja.character
          options = [hanja.character, ...wrongAnswers.map(h => h.character)]
          break
        case 'subjective':
          // 주관식 문제: 한자 보여주고 뜻 또는 음을 입력
          const subjectiveTypes = ['meaning', 'pronunciation']
          const subjectiveType = subjectiveTypes[Math.floor(Math.random() * subjectiveTypes.length)]
          if (subjectiveType === 'meaning') {
            question = `'${hanja.character}'의 뜻을 입력하세요`
            correctAnswer = hanja.meaning
          } else {
            question = `'${hanja.character}'의 음을 입력하세요`
            correctAnswer = hanja.pronunciation
          }
          break
      }
      
      // 객관식인 경우에만 옵션 섞기
      if (questionType !== 'subjective') {
        options = options.sort(() => Math.random() - 0.5)
      }
      
      return {
        id: index, // 퀴즈 문제 고유 ID (인덱스 기반)
        hanjaId: hanja.id,
        question,
        options,
        correctAnswer,
        questionType,
      }
    })
    
    setQuestions(quizQuestions)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setSubjectiveAnswer('')
    setScore(0)
    setShowResult(false)
  }

  const handleStartQuiz = (count: 10 | 20 | 30) => {
    setQuizCount(count)
    generateQuestions(count)
  }

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return

    setSelectedAnswer(answer)
    const currentQuestion = questions[currentQuestionIndex]
    const isCorrect = answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim()
    
    if (isCorrect) {
      setScore(score + 1)
    }
    
    // 진행도 업데이트
    updateProgress(currentQuestion.hanjaId, isCorrect)
    
    // 다음 문제로 이동 또는 결과 표시
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setSubjectiveAnswer('')
      } else {
        setShowResult(true)
      }
    }, 1500)
  }

  const handleSubjectiveSubmit = () => {
    if (!subjectiveAnswer.trim()) return
    handleAnswer(subjectiveAnswer)
  }

  // 퀴즈 개수 선택 화면
  if (quizCount === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>돌아가기</span>
            </button>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">퀴즈 개수 선택</h2>
              <p className="text-gray-600 mb-12">풀고 싶은 문제 개수를 선택하세요</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => handleStartQuiz(10)}
                  className="group relative overflow-hidden px-8 py-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative z-10">
                    <div className="text-5xl font-bold mb-2">10</div>
                    <div className="text-lg">문제</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <button
                  onClick={() => handleStartQuiz(20)}
                  className="group relative overflow-hidden px-8 py-12 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative z-10">
                    <div className="text-5xl font-bold mb-2">20</div>
                    <div className="text-lg">문제</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <button
                  onClick={() => handleStartQuiz(30)}
                  className="group relative overflow-hidden px-8 py-12 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative z-10">
                    <div className="text-5xl font-bold mb-2">30</div>
                    <div className="text-lg">문제</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl">퀴즈 생성 중...</div>
      </div>
    )
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
              <h2 className="text-4xl font-bold mb-8">퀴즈 완료!</h2>
              
              <div className="mb-8">
                <div className="text-8xl font-bold text-primary-600 mb-4">
                  {score} / {questions.length}
                </div>
                <div className="text-2xl text-gray-600">
                  정답률: {percentage.toFixed(0)}%
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setQuizCount(null)
                    setQuestions([])
                    setCurrentQuestionIndex(0)
                    setSelectedAnswer(null)
                    setSubjectiveAnswer('')
                    setScore(0)
                    setShowResult(false)
                  }}
                  className="flex-1 px-6 py-4 bg-primary-600 text-white rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  다시 시작
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="flex-1 px-6 py-4 bg-gray-600 text-white rounded-lg text-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  홈으로
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl">퀴즈 문제를 불러올 수 없습니다.</div>
      </div>
    )
  }

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100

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

          <div className="text-lg font-semibold">
            점수: {score} / {questions.length}
          </div>
        </div>

        {/* 진행 상황 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              문제 {currentQuestionIndex + 1} / {questions.length}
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

        {/* 퀴즈 카드 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-12">
            <h3 className="text-3xl font-bold text-center mb-12">
              {currentQuestion.question}
            </h3>

            {currentQuestion.questionType === 'subjective' ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={subjectiveAnswer}
                  onChange={(e) => setSubjectiveAnswer(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !selectedAnswer) {
                      handleSubjectiveSubmit()
                    }
                  }}
                  disabled={!!selectedAnswer}
                  placeholder="정답을 입력하세요"
                  className={`w-full px-6 py-4 text-xl border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                    selectedAnswer
                      ? subjectiveAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim()
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-gray-300 focus:border-primary-500'
                  }`}
                />
                {selectedAnswer && (
                  <div className={`p-4 rounded-lg ${
                    subjectiveAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim()
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    <div className="flex items-center gap-2">
                      {subjectiveAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim() ? (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-semibold">정답입니다!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5" />
                          <span className="font-semibold">오답입니다. 정답: {currentQuestion.correctAnswer}</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
                {!selectedAnswer && (
                  <button
                    onClick={handleSubjectiveSubmit}
                    disabled={!subjectiveAnswer.trim()}
                    className="w-full px-6 py-4 bg-primary-600 text-white rounded-xl text-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    제출
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options?.map((option: string, index: number) => {
                  const isSelected = selectedAnswer === option
                  const isCorrect = option === currentQuestion.correctAnswer
                  const showCorrect = selectedAnswer && isCorrect
                  const showWrong = selectedAnswer && isSelected && !isCorrect

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      disabled={!!selectedAnswer}
                      className={`p-6 rounded-xl text-xl font-semibold transition-all ${
                        showCorrect
                          ? 'bg-green-500 text-white'
                          : showWrong
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      } ${selectedAnswer ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {showCorrect && <CheckCircle className="w-6 h-6" />}
                        {showWrong && <XCircle className="w-6 h-6" />}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
