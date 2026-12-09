'use client'

import { type PropsWithChildren } from 'react'

import { ThemeProvider as NextThemeProvider } from 'next-themes'

const themeProviderProps: any = {
  attribute: 'class',
  defaultTheme: 'system',
  storageKey: 'xuerzong-com-theme',
  enableSystem: true,
}

// React 19 warns whenever a <script> is created on the client, so the browser-side
// copy is marked as inert data. The server-rendered copy still runs before paint.
const scriptProps = typeof window === 'undefined' ? undefined : { type: 'application/json' }

const ThemeProvider: React.FC<PropsWithChildren> = (props) => {
  return <NextThemeProvider {...props} {...themeProviderProps} scriptProps={scriptProps} />
}

export default ThemeProvider
