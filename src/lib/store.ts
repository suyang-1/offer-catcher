import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 技能定义
export interface SkillItem {
  name: string;
  level: number; // 0-1
}

// 性格维度
export interface PersonalityItem {
  name: string;
  level: number; // 0-1
}

// 偏好
export interface PreferenceItem {
  city: string;
  workStyle: string; // '远程' | '混合' | '坐班' | '适中'
  salaryMin: number;
  salaryRange: string; // e.g. "15K-25K"
  industry: string;
  companySize: string; // e.g. '初创(1-50人)' | '中小型(50-500人)' | '中大型(500-5000人)' | '大型(5000人+)'
}

// 岗位信息
export interface JobProfile {
  id: string;
  title: string;
  company: string;
  description: string;
  skills_required: Record<string, number>;
  personality_fit: Record<string, number>;
  preference: {
    city: string;
    workStyle: string;
    salary_range: string;
  };
  category: string;
  salary_range: string;
}

// 匹配结果
export interface MatchResult {
  jobId: string;
  jobTitle: string;
  company: string;
  score: number;
  skillScore: number;
  personalityScore: number;
  preferenceScore: number;
  gaps: string[];
  suggestions: string[];
}

// 路径步骤
export interface PathStep {
  id: string;
  title: string;
  description: string;
  type: 'skill' | 'project' | 'internship' | 'certification';
  impact: number; // 提升百分比
}

interface AppState {
  // 用户画像
  userName: string;
  skills: SkillItem[];
  personality: PersonalityItem[];
  preference: PreferenceItem;

  // 匹配结果
  matchResults: MatchResult[];
  selectedJobId: string | null;

  // Actions
  setUserName: (name: string) => void;
  addSkill: (skill: SkillItem) => void;
  removeSkill: (name: string) => void;
  updateSkillLevel: (name: string, level: number) => void;
  setSkills: (skills: SkillItem[]) => void;
  addPersonality: (item: PersonalityItem) => void;
  removePersonality: (name: string) => void;
  updatePersonalityLevel: (name: string, level: number) => void;
  setPersonality: (items: PersonalityItem[]) => void;
  setPreference: (pref: Partial<PreferenceItem>) => void;
  setMatchResults: (results: MatchResult[]) => void;
  setSelectedJobId: (id: string | null) => void;
  resetProfile: () => void;
}

const defaultPreference: PreferenceItem = {
  city: '',
  workStyle: '适中',
  salaryMin: 0,
  salaryRange: '',
  industry: '',
  companySize: '',
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      userName: '',
      skills: [],
      personality: [],
      preference: { ...defaultPreference },
      matchResults: [],
      selectedJobId: null,

      setUserName: (name) => set({ userName: name }),

      addSkill: (skill) =>
        set((state) => {
          if (state.skills.find((s) => s.name === skill.name)) return state;
          return { skills: [...state.skills, skill] };
        }),

      removeSkill: (name) =>
        set((state) => ({
          skills: state.skills.filter((s) => s.name !== name),
        })),

      updateSkillLevel: (name, level) =>
        set((state) => ({
          skills: state.skills.map((s) =>
            s.name === name ? { ...s, level } : s
          ),
        })),

      setSkills: (skills) => set({ skills }),

      addPersonality: (item) =>
        set((state) => {
          if (state.personality.find((p) => p.name === item.name)) return state;
          return { personality: [...state.personality, item] };
        }),

      removePersonality: (name) =>
        set((state) => ({
          personality: state.personality.filter((p) => p.name !== name),
        })),

      updatePersonalityLevel: (name, level) =>
        set((state) => ({
          personality: state.personality.map((p) =>
            p.name === name ? { ...p, level } : p
          ),
        })),

      setPersonality: (items) => set({ personality: items }),

      setPreference: (pref) =>
        set((state) => ({
          preference: { ...state.preference, ...pref },
        })),

      setMatchResults: (results) => set({ matchResults: results }),
      setSelectedJobId: (id) => set({ selectedJobId: id }),

      resetProfile: () =>
        set({
          userName: '',
          skills: [],
          personality: [],
          preference: { ...defaultPreference },
          matchResults: [],
          selectedJobId: null,
        }),
    }),
    {
      name: 'offer-catcher-storage',
    }
  )
);
