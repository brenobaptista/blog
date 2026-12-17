import { useState, useEffect, ReactNode } from 'react'
import { ThemeProvider, DefaultTheme } from 'styled-components'

import ThemeContext from '@/contexts/ThemeContext'
import { dracula, retro } from '@/styles/themes'

interface IThemeProvider {
  children: ReactNode
}

const Provider = ({ children }: IThemeProvider) => {
  const [theme, setTheme] = useState<DefaultTheme>(dracula)

  useEffect(() => {
    if (localStorage.getItem('theme') === 'retro') {
      setTheme(retro)
    }
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme.mode === 'retro' ? dracula : retro

    setTheme(nextTheme)
    localStorage.setItem('theme', nextTheme.mode)
    localStorage.setItem('hasToggledTheme', 'true')
  }

  return (
    <ThemeProvider theme={theme}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </ThemeProvider>
  )
}

export default Provider
