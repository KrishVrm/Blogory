import { createContext, useState, useContext, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

const lightTheme = {
  bg: {
    primary: '#ffffff',
    secondary: '#f5f5f5',
    tertiary: '#efefef',
  },
  text: {
    primary: '#000000',
    secondary: '#666666',
    tertiary: '#999999',
  },
  accent: {
    primary: '#000000',
    secondary: '#666666',
  },
  card: {
    bg: '#ffffff',
    border: '#e0e0e0',
  },
}

const darkTheme = {
  bg: {
    primary: '#1a1a1a',
    secondary: '#242424',
    tertiary: '#2d2d2d',
  },
  text: {
    primary: '#ffffff',
    secondary: '#a0a0a0',
    tertiary: '#808080',
  },
  accent: {
    primary: '#ffffff',
    secondary: '#a0a0a0',
  },
  card: {
    bg: '#242424',
    border: '#333333',
  },
}

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-mode')
      return saved ? saved === 'dark' : false
    }
    return false
  })

  useEffect(() => {
    localStorage.setItem('theme-mode', isDark ? 'dark' : 'light')
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark(!isDark)
  const theme = isDark ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  )
}

