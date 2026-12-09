import React from 'react'
import s from './index.module.scss'
import { Slot } from 'radix-ui'
import cls from 'classnames'

interface ContainerProps {
  size?: 'md' | 'sm'
}

export const Container: React.FC<
  React.PropsWithChildren<React.ComponentProps<'div'> & ContainerProps>
> = ({ children, size, ...restProps }) => {
  return (
    <Slot.Root {...restProps}>
      <div className={cls(s.Container, size === 'md' && s.Md, size === 'sm' && s.Sm)}>
        {children}
      </div>
    </Slot.Root>
  )
}
