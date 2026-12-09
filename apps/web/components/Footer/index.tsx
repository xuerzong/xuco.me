import { Container } from 'components/Container'
import NextLink from 'next/link'
import CONFIG from 'constants/config'
import s from './index.module.scss'
const footerLinks = [
  [
    {
      name: '首页',
      path: '/',
    },
    {
      name: '工具',
      path: '/uses',
    },
  ],
  [
    {
      name: 'GitHub',
      path: `https://github.com/${CONFIG.GITHUB}`,
    },
  ],
]

const FooterLinks = () => {
  return (
    <div className={s.FooterLinks}>
      {footerLinks.map((footerLink, footerLinkKey) => (
        <ul className={s.FooterLinkList} key={footerLinkKey}>
          {footerLink.map((link, linkKey) => (
            <li className={s.FooterLinkItem} key={linkKey}>
              <NextLink href={link.path}>
                <span>{link.name}</span>
              </NextLink>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

const FooterBanner = () => {
  return (
    <span className={s.FooterBanner}>
      <span>©2020-{new Date().getFullYear()} </span>
      <span className="uppercase">{CONFIG.WEB_AUTHOR}</span>
    </span>
  )
}

export const Footer: React.FC = () => {
  return (
    <footer className={s.Footer}>
      <Container className={s.FooterWrapper}>
        <FooterLinks />
        <FooterBanner />
      </Container>
    </footer>
  )
}
