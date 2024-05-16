'use client'
import { useCallback, useState, useEffect } from 'react'
import { ConfigProvider } from 'antd'
import ptBR from 'antd/lib/locale/pt_BR'
import { ThemeProvider } from 'styled-components'

import GlobalStyles from '@/styles/globalStyles'
import { useTheme } from '@/hooks/useTheme'
import { defaultTheme, themes } from '@/styles/configThemes'
import Header from '@/components/Header'
import { GlobalProvider } from '@/context/global'


export default function RootLayout({ children }) {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useTheme('theme', defaultTheme)

  const toggleTheme = useCallback(({ target }) => {
    const { name } = target
    const currentTheme = themes.filter(t => t.name === name)[0]

    setTheme(currentTheme)
  }, [setTheme, theme])

  useEffect(() => {
    setLoading(false)
  }, [])

  if (loading) {
    return 'Carregando...'
  }

  return (
    <ConfigProvider
      locale={ptBR}
      theme={{
        token: {
          colorPrimary: theme.primary,
          colorLink: theme.primary,
          colorLinkHover: theme.secondary,
          colorPrimaryActive: theme.primary,
          borderRadius: 4
        },
        components: { Modal: { wireframe: true }},
      }}
    >
      <ThemeProvider theme={theme || defaultTheme}>
        <html lang="pt-br">
          <GlobalProvider>
            <Header toggleTheme={toggleTheme} />
            <body>  
              <div>
                {children}
              </div>

              <GlobalStyles />    
            </body>
          </GlobalProvider>
        </html>
      </ThemeProvider>
    </ConfigProvider>
  )
}