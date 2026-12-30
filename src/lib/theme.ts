export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

const DEFAULT_STORAGE_KEY = 'ui-theme'
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function prefersDark(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(DARK_MEDIA_QUERY).matches
  )
}

/**
 * Read the persisted theme preference from localStorage.
 * Returns `'system'` when unset, unrecognized, or when storage is unavailable.
 */
export function getStoredTheme(storageKey = DEFAULT_STORAGE_KEY): ThemePreference {
  if (typeof window === 'undefined') return 'system'
  try {
    const stored = window.localStorage.getItem(storageKey)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // Storage may be unavailable in restricted contexts.
  }
  return 'system'
}

/** Resolve a theme preference (`'light' | 'dark' | 'system'`) to a concrete theme. */
export function resolveTheme(preference: ThemePreference): Theme {
  if (preference === 'dark' || preference === 'light') return preference
  return prefersDark() ? 'dark' : 'light'
}

export function getActiveTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/**
 * Apply a theme preference to `<html data-theme>` and persist it to localStorage.
 * Passing `'system'` clears the stored override and falls back to `prefers-color-scheme`.
 * To prevent FOUC on initial load, inline {@link getThemeInitScript} in `<head>`.
 */
export function applyTheme(preference: ThemePreference, storageKey = DEFAULT_STORAGE_KEY): Theme {
  const resolved = resolveTheme(preference)
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    if (resolved === 'dark') {
      root.dataset.theme = 'dark'
    } else {
      delete root.dataset.theme
    }
    root.style.colorScheme = resolved
  }
  if (typeof window !== 'undefined') {
    try {
      if (preference === 'system') {
        window.localStorage.removeItem(storageKey)
      } else {
        window.localStorage.setItem(storageKey, preference)
      }
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
  }
  return resolved
}

export function toggleTheme(storageKey = DEFAULT_STORAGE_KEY): Theme {
  const next: Theme = getActiveTheme() === 'dark' ? 'light' : 'dark'
  return applyTheme(next, storageKey)
}

/**
 * Return an inline `<head>` script string that applies the initial theme before first paint.
 * Mirrors {@link getStoredTheme} and {@link resolveTheme} so `'system'` and unset values
 * fall back to `prefers-color-scheme` without flashing.
 */
export function getThemeInitScript(storageKey = DEFAULT_STORAGE_KEY): string {
  const key = JSON.stringify(storageKey).replace(/</g, '\\u003c')
  return `(function(){try{var t;try{t=localStorage.getItem(${key});}catch(e){}var d=t==='dark'||(t!=='light'&&typeof window.matchMedia==='function'&&window.matchMedia('${DARK_MEDIA_QUERY}').matches);var r=document.documentElement;if(d){r.dataset.theme='dark';}else{delete r.dataset.theme;}r.style.colorScheme=d?'dark':'light';}catch(e){}})();`
}
