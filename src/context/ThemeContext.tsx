import { createContext, useContext, useEffect } from 'react'

type ThemeContextValue = {
  darkMode: boolean
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const darkMode = true

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.add('dark')
  }, [])

  return <ThemeContext.Provider value={{ darkMode }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
