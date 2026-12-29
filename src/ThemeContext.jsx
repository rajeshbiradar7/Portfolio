import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const ThemeContext = createContext()

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [storedOverride, setStoredOverride] = useState(() => {
    try {
      const saved = localStorage.getItem('color-scheme')
      return saved === 'light' || saved === 'dark' ? saved : null
    } catch {
      return null
    }
  })

  const [systemScheme, setSystemScheme] = useState(getSystemScheme)
  const theme = storedOverride ?? systemScheme

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = e => setSystemScheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onStorage = e => {
      if (e.key === 'color-scheme') {
        setStoredOverride(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) meta.setAttribute('content', storedOverride ?? 'light dark')
  }, [theme, storedOverride])

  const toggleTheme = useCallback(() => {
    const target = theme === 'dark' ? 'light' : 'dark'
    const currentSys = getSystemScheme()
    const apply = () => {
      try {
        if (target === currentSys) {
          localStorage.removeItem('color-scheme')
          setStoredOverride(null)
        } else {
          localStorage.setItem('color-scheme', target)
          setStoredOverride(target)
        }
      } catch {
        setStoredOverride(target)
      }
      document.documentElement.setAttribute('data-theme', target)
    }

    if (
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches
    ) {
      document.startViewTransition(apply)
    } else {
      apply()
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, storedOverride, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
