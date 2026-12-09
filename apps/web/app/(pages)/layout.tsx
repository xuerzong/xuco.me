import { Container } from 'components/Container'

const PagesLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <Container className="mdx">{children}</Container>
}

export default PagesLayout
