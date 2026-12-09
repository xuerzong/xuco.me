'use client'

import React from 'react'
import { Link } from '../ALink'
import { Slot } from 'radix-ui'
import { ICONS, DARK_ICONS } from 'constants/icons'
import s from './index.module.scss'
import { useTheme } from 'next-themes'
import { useIsClient } from 'lib/hooks/useIsClient'

interface IconLinkProps {
  href: string
  title: string
  icon: string
}

const getIconByName = (name: string, resolvedTheme?: string) => {
  if (resolvedTheme === 'dark' && DARK_ICONS[name]) {
    return DARK_ICONS[name]
  }
  return ICONS[name]
}

const FaviconIcon: React.FC<{ url: string }> = ({ url = '', ...restProps }) => {
  if (url.startsWith('https')) {
    const urlInstance = new URL(url)
    return <img src={`https://favicon.xuco.me/${urlInstance.host}`} {...restProps} />
  }
  return (
    <Slot.Root {...restProps}>
      <div className={s.FaviconIconFallback} />
    </Slot.Root>
  )
}

export const IconLink: React.FC<IconLinkProps> = ({ icon, href, title }) => {
  const isClient = useIsClient()
  const { resolvedTheme } = useTheme()
  const IconComponent = getIconByName(icon, resolvedTheme)
  const children = (
    <>
      {isClient && (
        <Slot.Root className={s.IconLinkIcon}>
          {IconComponent ? React.createElement(IconComponent) : <FaviconIcon url={href} />}
        </Slot.Root>
      )}
      <div>{title}</div>
    </>
  )

  if (!href) {
    return <div className={s.IconLink}>{children}</div>
  }
  return (
    <Link className={s.IconLink} href={href}>
      {children}
    </Link>
  )
}
