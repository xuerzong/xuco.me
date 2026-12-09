import { Container } from 'components/Container'
import NextLink from 'next/link'
import cls from 'classnames'
import CONFIG from 'constants/config'
import s from './index.module.scss'
import { ThemeButton } from 'components/ThemeButton'

export const Header = () => {
  return (
    <div className={s.Header}>
      <Container className={s.HeaderWrapper}>
        <NextLink href="/" className={s.Title}>
          <h1>{CONFIG.WEB_AUTHOR}</h1>
        </NextLink>

        <ThemeButton />
      </Container>
    </div>
  )
}
