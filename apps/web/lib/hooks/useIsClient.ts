import { useLayoutEffect, useState } from 'react'

export const useIsClient = () => {
  const [mounted, setMounted] = useState(false)
  useLayoutEffect(() => {
    setMounted(true)
  }, [])
  return mounted
}
