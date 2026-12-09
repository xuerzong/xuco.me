'use client'

import React from 'react'
import { useTheme } from 'next-themes'
import { SunIcon, MoonIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { ClientOnly } from 'components/client-only'
import s from './index.module.scss'

enum Theme {
  Dark = 'dark',
  Light = 'light',
}

export const ThemeButtonRoot: React.FC = () => {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const isDarkTheme = theme === Theme.Dark || resolvedTheme === Theme.Dark

  return (
    <motion.button
      className={s.ThemeButton}
      aria-label="theme-btn"
      onClick={() => setTheme(isDarkTheme ? Theme.Light : Theme.Dark)}
      whileHover={{
        scale: 1.1,
      }}
      whileTap={{
        scale: 0.9,
      }}
    >
      {isDarkTheme ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
    </motion.button>
  )
}

export const ThemeButton: React.FC = () => {
  return (
    <ClientOnly>
      <ThemeButtonRoot />
    </ClientOnly>
  )
}
