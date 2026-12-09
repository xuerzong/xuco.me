import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'
import Table from 'components/mdx/table'
import { Link } from 'components/mdx/ALink'
import { CodeBlock } from 'components/mdx/CodeBlock'
import { Tag } from 'components/mdx/tag'
import { IconLink } from 'components/mdx/IconLink'
import { Flex } from 'components/mdx/Flex'

const components = {
  a: Link,
  pre: CodeBlock,
  Image,
  table: Table,
  tr: Table.Tr,
  th: Table.Th,
  td: Table.Td,
  Tag,
  IconLink,
  Flex,
} as MDXComponents

export function useMDXComponents(): MDXComponents {
  return components
}
