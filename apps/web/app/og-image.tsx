import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import CONFIG from 'constants/config'
import { themeColors } from 'lib/color'

type OgImageOptions = {
  title: string
  description?: string
  eyebrow?: string
}

const ogFonts = [
  {
    name: 'DM Sans',
    data: readFileSync(join(process.cwd(), 'assets/fonts/DMSans-Regular.woff')),
    weight: 400 as const,
    style: 'normal' as const,
  },
  {
    name: 'DM Sans',
    data: readFileSync(join(process.cwd(), 'assets/fonts/DMSans-Bold.woff')),
    weight: 700 as const,
    style: 'normal' as const,
  },
]

export const ogImageSize = {
  width: 1200,
  height: 630,
}

export const ogImageContentType = 'image/png'

export const createOgImage = ({ title, description, eyebrow }: OgImageOptions) => {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          padding: '56px',
          background: `linear-gradient(135deg, ${themeColors.neutral[900]} 0%, #14161d 100%)`,
          color: themeColors.neutral[100],
          fontFamily: 'DM Sans, sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '32px',
            border: `1px solid ${themeColors.neutral[200]}`,
            borderRadius: '32px',
            opacity: 0.65,
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
            borderRadius: '28px',
            border: `2px solid ${themeColors.neutral[200]}`,
            background: 'rgba(16, 18, 24, 0.78)',
            padding: '40px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: 18,
                color: themeColors.primary[500],
                textTransform: 'uppercase',
                letterSpacing: '0.18em',
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 9999,
                  background: themeColors.primary[500],
                  display: 'flex',
                }}
              />
              <div style={{ display: 'flex' }}>{eyebrow || 'xuco.me'}</div>
            </div>
            <div style={{ display: 'flex', fontSize: 18, color: themeColors.primary[500] }}>
              {CONFIG.WEB_AUTHOR}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div
              style={{
                display: 'flex',
                fontSize: 64,
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                whiteSpace: 'pre-wrap',
              }}
            >
              {title}
            </div>
            {description ? (
              <div
                style={{
                  display: 'flex',
                  maxWidth: '88%',
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: themeColors.primary[500],
                }}
              >
                {description}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              fontSize: 24,
              color: themeColors.primary[500],
            }}
          >
            <div style={{ display: 'flex', color: themeColors.green[500] }}>
              {CONFIG.SITE_URL.replace(/^https?:\/\//, '')}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogImageSize, fonts: ogFonts }
  )
}
