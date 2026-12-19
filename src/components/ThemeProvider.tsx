import { useState, useSyncExternalStore, ReactNode } from 'react'
import { ThemeProvider, DefaultTheme } from 'styled-components'

import ThemeContext from '@/contexts/ThemeContext'
import { dracula, retro } from '@/styles/themes'

interface IThemeProvider {
  children: ReactNode
}

const Provider = ({ children }: IThemeProvider) => {
  const savedMode = useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem('theme'),
    () => null
  )
  const [mode, setMode] = useState<string | null>(null)
  const theme: DefaultTheme = (mode ?? savedMode) === 'retro' ? retro : dracula

  const toggleTheme = () => {
    const nextTheme = theme.mode === 'retro' ? dracula : retro

    setMode(nextTheme.mode)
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
