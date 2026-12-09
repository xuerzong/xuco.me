import type { Metadata } from 'next'
import { Container } from 'components/Container'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Not Found',
  description: '页面找不到了...',
}

const NotFound = () => {
  return (
    <Container
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '320px',
      }}
    >
      <h1
        style={{
          fontSize: '1.25rem',
          marginBottom: '1rem',
        }}
      >
        页面找不到了...
      </h1>
      <div>
        <Link
          href="/"
          style={{
            backgroundColor: `rgba(var(--color-primary-600))`,
            color: 'white',
            textDecoration: 'none',
            padding: '.5rem 1rem',
            borderRadius: 'var(--border-radius)',
          }}
        >
          返回首页
        </Link>
      </div>
    </Container>
  )
}

export default NotFound
