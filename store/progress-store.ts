import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ExamResult, UserProgress } from '@/types/hanja'

interface ProgressState {
  progress: Record<number, UserProgress>
  learnSessions: Record<string, number[]> // 필터별 학습 세션 저장
  examResults: ExamResult[]
  updateProgress: (hanjaId: number, correct: boolean) => void
  getProgress: (hanjaId: number) => UserProgress
  resetProgress: () => void
  resetAllSessions: () => void
  saveLearnSession: (filter: string, session: number[]) => void
  getLearnSession: (filter: string) => number[]
  addExamResult: (result: ExamResult) => void
  resetExamResults: () => void
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: {},
      learnSessions: {},
      examResults: [],
      
      updateProgress: (hanjaId: number, correct: boolean) => {
        set((state) => {
          const current = state.progress[hanjaId] || {
            hanjaId,
            masteryLevel: 0,
            lastReviewed: null,
            reviewCount: 0,
            correctCount: 0,
            incorrectCount: 0,
          }

          const newProgress = {
            ...current,
            lastReviewed: new Date(),
            reviewCount: current.reviewCount + 1,
            correctCount: correct ? current.correctCount + 1 : current.correctCount,
            incorrectCount: !correct ? current.incorrectCount + 1 : current.incorrectCount,
          }

          // 정답률에 따라 숙달도 계산 (0-5)
          const accuracy = newProgress.correctCount / newProgress.reviewCount
          newProgress.masteryLevel = Math.min(5, Math.floor(accuracy * 6))

          return {
            progress: {
              ...state.progress,
              [hanjaId]: newProgress,
            },
          }
        })
      },

      getProgress: (hanjaId: number) => {
        const progress = get().progress[hanjaId]
        if (!progress) {
          return {
            hanjaId,
            masteryLevel: 0,
            lastReviewed: null,
            reviewCount: 0,
            correctCount: 0,
            incorrectCount: 0,
          }
        }
        return progress
      },

      resetProgress: () => {
        set({ progress: {}, learnSessions: {}, examResults: [] })
      },

      resetAllSessions: () => {
        set((state) => ({
          learnSessions: {},
        }))
      },

      saveLearnSession: (filter: string, session: number[]) => {
        set((state) => ({
          learnSessions: {
            ...state.learnSessions,
            [filter]: session,
          },
        }))
      },

      getLearnSession: (filter: string) => {
        return get().learnSessions[filter] || []
      },

      addExamResult: (result: ExamResult) => {
        set((state) => ({
          examResults: [result, ...state.examResults].slice(0, 200), // 최근 200개만 유지
        }))
      },

      resetExamResults: () => {
        set({ examResults: [] })
      },
    }),
    {
      name: 'hanja-progress-storage',
    }
  )
)
