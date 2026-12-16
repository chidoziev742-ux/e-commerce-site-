import { appConfig } from '../config/appConfig.js'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const defaultSettings = {
  storeName: appConfig.name,
  tagline: appConfig.tagline,
  logoUrl: '',
  primaryColor: appConfig.branding.primaryColor,
  accentColor: appConfig.branding.accentColor,
  announcement: 'Your Trusted Eye in China',
  description: 'Shopping, sourcing and procurement from China.',
  supportEmail: '',
  supportPhone: '',
  socialLinks: [],
  currency: 'NGN',
  language: 'English',
}

const legacyDefaults = {
  storeName: 'Velora',
  tagline: 'A modern lifestyle shopping experience',
  announcement: 'New season collection — discover the latest arrivals',
  description: 'Considered fashion and lifestyle essentials.',
}

const navyDefaults = { primaryColor: '#142538', accentColor: '#B28A44' }

export function migrateBranding(saved, version = 1) {
  const settings = { ...defaultSettings, ...saved }
  const defaults = version === 3 ? navyDefaults : version === 1 ? legacyDefaults : {}
  for (const [key, value] of Object.entries(defaults)) {
    if (settings[key] === value) settings[key] = defaultSettings[key]
  }
  return settings
}

function applyBrandSettings(settings) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.style.setProperty('--brand-primary', settings.primaryColor)
  root.style.setProperty('--brand-accent', settings.accentColor)
  root.style.setProperty('--color-charcoal', settings.primaryColor)
  root.style.setProperty('--color-muted-gold', settings.accentColor)
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSettings: (changes) => set((state) => {
        const settings = { ...state.settings, ...changes }
        applyBrandSettings(settings)
        return { settings }
      }),
      restoreDefaults: () => {
        applyBrandSettings(defaultSettings)
        set({ settings: defaultSettings })
      },
    }),
    {
      name: 'velora.settings.v1',
      storage: createJSONStorage(() => localStorage),
      version: 4,
      migrate: (state, version) => {
        if (![1, 2, 3].includes(version) || typeof state?.settings?.storeName !== 'string') {
          throw new Error('Unsupported store settings')
        }
        return { settings: migrateBranding(state.settings, version) }
      },
    },
  ),
)

if (typeof window !== 'undefined') {
  const initial = useSettingsStore.getState().settings
  applyBrandSettings(initial)
  useSettingsStore.subscribe((state) => applyBrandSettings(state.settings))
}
