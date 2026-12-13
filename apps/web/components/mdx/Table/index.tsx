import React from 'react'
import s from './index.module.scss'

export const Table: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className={s.Table}>
      <table>{children}</table>
    </div>
  )
}
