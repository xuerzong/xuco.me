'use client'
import React, { useEffect, useRef, useState } from 'react'
import cls from 'classnames'
import { Slot, Tooltip } from 'radix-ui'
import { motion } from 'motion/react'
import { useDebounce } from 'use-debounce'
import { CopyCheckIcon, CopyIcon } from 'lucide-react'
import s from './index.module.scss'

interface CopyBtnProps {
  onClick(): void
  className?: string
}

const CopyButton: React.FC<CopyBtnProps> = ({ className, onClick }) => {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number>(0)
  const [tooltipOpen, setTooltipOpen] = useDebounce(false, 300)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopy: React.MouseEventHandler<HTMLButtonElement> = () => {
    if (copied) {
      return
    }
    setCopied(true)
    onClick()
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 1000)
  }

  return (
    <Tooltip.Provider>
      <Tooltip.Root onOpenChange={setTooltipOpen} open={tooltipOpen || copied} delayDuration={300}>
        <Tooltip.Trigger asChild>
          <motion.button
            aria-label="copy"
            type="button"
            className={cls(s.CopyButton, copied && s.Success)}
            onClick={handleCopy}
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.9,
            }}
          >
            {copied ? <CopyCheckIcon /> : <CopyIcon />}
          </motion.button>
        </Tooltip.Trigger>

        <Tooltip.Portal>
          <Tooltip.Content sideOffset={4} side="top" className={s.CopyButtonTipContent}>
            {copied ? '已复制' : '复制'}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

export const CodeBlock: React.FC<React.PropsWithChildren<React.ComponentProps<'pre'>>> = (
  props
) => {
  const preRef = useRef<HTMLDivElement>(null)

  const handleCopy = () => {
    navigator.clipboard.writeText(preRef.current?.textContent || '')
  }

  return (
    <div ref={preRef} className={s.CodeBlock}>
      <CopyButton onClick={handleCopy} className="absolute top-2 right-2" />
      <Slot.Root {...props}>
        <pre className="m-0 p-4 text-sm">{props.children}</pre>
      </Slot.Root>
    </div>
  )
}
