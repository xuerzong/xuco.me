import { Geist, JetBrains_Mono, Roboto, DM_Sans } from 'next/font/google'

const DMSansFont = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
})

const JetBrainsMonoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
})

const fonts = { JetBrainsMonoFont, DMSansFont }

export default fonts
