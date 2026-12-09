import { Container } from 'components/Container'

const PostsLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <Container className="mdx" size="sm">
      {children}
    </Container>
  )
}

export default PostsLayout
