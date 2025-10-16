'use client'

import { useEffect, useState } from 'react'

export default function ThemeDebug() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const checkDarkMode = () => {
      setDarkMode(document.documentElement.classList.contains('dark'))
    }

    checkDarkMode()

    const observer = new MutationObserver(checkDarkMode)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="fixed top-4 right-4 bg-yellow-200 dark:bg-yellow-800 border-2 border-yellow-600 dark:border-yellow-400 rounded px-3 py-2 text-xs font-mono z-50">
      Dark mode: {darkMode ? '🌙 ON' : '☀️ OFF'}
    </div>
  )
}
