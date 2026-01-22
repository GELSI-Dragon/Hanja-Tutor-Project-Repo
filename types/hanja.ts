export interface Hanja {
  id: number
  character: string
  meaning: string
  pronunciation: string
  strokeCount: number
  level: number
  examples?: string[]
}

export interface UserProgress {
  hanjaId: number
  masteryLevel: number // 0-5 (0: 미학습, 5: 완전 숙달)
  lastReviewed: Date | null
  reviewCount: number
  correctCount: number
  incorrectCount: number
}

export interface QuizQuestion {
  id: number
  hanjaId: number
  questionType: 'meaning' | 'pronunciation' | 'character' | 'subjective'
  question: string
  options?: string[] // 주관식 문제는 options가 없을 수 있음
  correctAnswer: string
}

export type ExamMode = 'hunEumInput' | 'hanjaWrite'

export interface ExamItemResult {
  hanjaId: number
  correct: boolean
  userAnswer?: string // hunEumInput일 때만 저장
}

export interface ExamResult {
  id: string
  createdAt: string // ISO
  level: number // hanja.level 값(5~1)
  mode: ExamMode
  total: number
  correct: number
  accuracy: number // 0~100
  pageSize: number // 기본 100
  pageIndex: number // 0-based
  items: ExamItemResult[]
}
