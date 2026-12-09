import type { Metadata } from 'next'
import CONFIG from 'constants/config'
import 'styles/index.css'
import Script from 'next/script'
import { Header } from 'components/Header'
import { Footer } from 'components/Footer'
import fonts from 'fonts'
import { getColorCssVars } from 'lib/color'
import ThemeProvider from 'lib/providers/theme'

export const metadata: Metadata = {
  metadataBase: new URL(CONFIG.SITE_URL),
  title: {
    default: CONFIG.SITE_TITLE,
    template: `%s | ${CONFIG.SITE_TITLE}`,
  },
  description: CONFIG.SITE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  creator: 'xuerzong',
  openGraph: {
    title: CONFIG.SITE_TITLE,
    description: CONFIG.SITE_DESCRIPTION,
    url: CONFIG.SITE_URL,
    images: [{ url: '/og/index' }],
    siteName: CONFIG.SITE_TITLE,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: CONFIG.SITE_TITLE,
    description: CONFIG.SITE_DESCRIPTION,
    images: ['/og/index'],
    site: `@${CONFIG.TWITTER}`,
    siteId: CONFIG.TWITTER_ID,
    creator: `@${CONFIG.TWITTER}`,
    creatorId: CONFIG.TWITTER_ID,
  },
}

interface LayoutProps {
  params: Promise<{}>
}

const Layout: React.FC<React.PropsWithChildren<LayoutProps>> = async ({ children }) => {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: getColorCssVars() }} />
      </head>
      <body
        className={`${fonts.DMSansFont.className} ${fonts.JetBrainsMonoFont.variable} bg-background text-foreground`}
      >
        <ThemeProvider>
          <Script
            src="https://umami.xuco.me/script.js"
            data-website-id="59860341-b1d7-416c-869d-81daceda703e"
          />

          <Header />
          <main id="wrapper">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

export default Layout
