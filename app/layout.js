'use client'
import { ConfigProvider, theme } from 'antd'
import ptBR from 'antd/lib/locale/pt_BR'

import GlobalStyles from '../styles/globalStyles'

export default function RootLayout({ children }) {
  return (
    <ConfigProvider
      locale={ptBR}
      theme={{
        token: {
          colorPrimary: '#92a68a',
          colorLink: '#bcc499',
          colorLinkHover: '#bcc499',
          colorInfo: '#7b8f8a',
          colorPrimaryActive: '#92a68a',
          borderRadius: 4
        },
        components: { Modal: { wireframe: true }},
      }}
    >
      <html lang="pt-br">
        <head />

        <body>  
          <div>
            {children}
          </div>

          <GlobalStyles />    
        </body>
      </html>
    </ConfigProvider>
  )
}