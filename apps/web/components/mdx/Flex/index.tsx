import { Slot } from 'radix-ui'
import React, { CSSProperties } from 'react'

interface FlexProps {
  flexDirection: CSSProperties['flexDirection']
  alignItems: CSSProperties['alignItems']
  justifyContent: CSSProperties['justifyContent']
  gap: CSSProperties['gap']
  height: string
}

export const Flex: React.FC<React.PropsWithChildren<FlexProps>> = ({ children, ...restProps }) => {
  if (Array.isArray(children)) {
    return <div style={{ display: 'flex', ...restProps }}>{children}</div>
  }
  return (
    <Slot.Root style={{ display: 'flex', flexWrap: 'wrap', ...restProps }}>{children}</Slot.Root>
  )
}
