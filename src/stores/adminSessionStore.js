import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAdminSessionStore = create(
  persist(
    (set) => ({
      authenticated: false,
      operator: '',
      login: (operator = 'Demo Administrator') => set({ authenticated: true, operator }),
      logout: () => set({ authenticated: false, operator: '' }),
    }),
    {
      name: 'velora.admin-session.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
