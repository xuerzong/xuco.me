import NextLink from 'next/link'
import type { AnchorHTMLAttributes } from 'react'
import cls from 'classnames'
import s from './index.module.scss'

export const Link: React.FC<AnchorHTMLAttributes<HTMLAnchorElement>> = ({
  href,
  className,
  ...restProps
}) => {
  const isInternalLink = href && href.startsWith('/')
  const isAnchorLink = href && href.startsWith('#')

  if (isInternalLink) {
    return (
      <NextLink href={href} className={s.Link}>
        <span className={cls(className)} {...restProps} />
      </NextLink>
    )
  }
  if (isAnchorLink) {
    return <a href={href} className={cls(className, s.Link)} {...restProps} />
  }

  return (
    <a
      target="_blank"
      rel="noreferrer"
      href={href}
      className={cls(className, s.Link)}
      {...restProps}
    />
  )
}

export default Link
