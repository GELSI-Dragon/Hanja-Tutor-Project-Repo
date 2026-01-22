import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type HanjaLevel = 'level8' | 'level7' | 'jun6' | 'jun5' | 'jun4'

interface LevelState {
  selectedLevel: HanjaLevel | null
  setLevel: (level: HanjaLevel) => void
  getLevelNumber: (level: HanjaLevel) => number
  getLevelRange: (level: HanjaLevel) => number
  getLevelName: (level: HanjaLevel) => string
}

export const useLevelStore = create<LevelState>()(
  persist(
    (set, get) => ({
      selectedLevel: 'jun4', // 기본값: 준4급
      
      setLevel: (level: HanjaLevel) => {
        set({ selectedLevel: level })
      },
      
      getLevelNumber: (level: HanjaLevel) => {
        const levelMap = {
          'level8': 5, // 8급: level 5
          'level7': 4, // 7급: level 4
          'jun6': 3, // 준6급: level 3
          'jun5': 2, // 준5급: level 2
          'jun4': 1, // 준4급: level 1
        }
        return levelMap[level]
      },
      
      getLevelRange: (level: HanjaLevel) => {
        // 선택한 급수에 해당하는 정확한 level 값 반환
        const levelMap = {
          'level8': 5, // 8급만
          'level7': 4, // 7급만
          'jun6': 3, // 준6급만
          'jun5': 2, // 준5급만
          'jun4': 1, // 준4급만
        }
        return levelMap[level]
      },
      
      getLevelName: (level: HanjaLevel) => {
        const nameMap = {
          'level8': '8급 (50자)',
          'level7': '7급 (150자)',
          'jun6': '준6급 (225자)',
          'jun5': '준5급 (400자)',
          'jun4': '준4급 (750자)',
        }
        return nameMap[level]
      },
    }),
    {
      name: 'hanja-level-storage',
    }
  )
)
