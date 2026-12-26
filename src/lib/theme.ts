export type Theme = 'light' | 'dark'

const DEFAULT_STORAGE_KEY = 'ui-theme'

export function getStoredTheme(storageKey = DEFAULT_STORAGE_KEY): Theme {
  if (typeof window === 'undefined') return 'light'
  try {
    return window.localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function getActiveTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/**
 * Apply the active theme to `<html data-theme>` and persist it to localStorage.
 * To prevent FOUC on initial load, mirror the same `storageKey` in an inline `<head>` script.
 */
export function applyTheme(theme: Theme, storageKey = DEFAULT_STORAGE_KEY): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    if (theme === 'dark') {
      root.dataset.theme = 'dark'
    } else {
      delete root.dataset.theme
    }
    root.style.colorScheme = theme
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey, theme)
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
  }
}

export function toggleTheme(storageKey = DEFAULT_STORAGE_KEY): Theme {
  const next: Theme = getActiveTheme() === 'dark' ? 'light' : 'dark'
  applyTheme(next, storageKey)
  return next
}
