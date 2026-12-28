'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

declare global {
  interface Window {
    goatcounter?: {
      count?: (vars: { path: string; title: string; referrer: string }) => void
    }
  }
}

// Module scope: switching locale remounts the layout, which would reset a ref.
let lastPathname: string | null = null

export function PageViewTracker() {
  const pathname = usePathname()

  useEffect(() => {
    const isFirstLoad = lastPathname === null
    if (lastPathname === pathname) return
    lastPathname = pathname
    if (isFirstLoad) return

    window.goatcounter?.count?.({ path: pathname, title: document.title, referrer: '' })
  }, [pathname])

  return null
}
