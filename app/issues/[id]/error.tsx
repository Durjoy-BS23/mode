'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Button from '@/app/components/ui/Button'
import { ArrowLeftIcon, AlertTriangleIcon } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg p-8">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-yellow-100 dark:bg-yellow-900/20 p-3">
              <AlertTriangleIcon
                className="h-8 w-8 text-yellow-600 dark:text-yellow-400"
                aria-hidden="true"
              />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error.message ||
              'An unexpected error occurred while loading this issue.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={reset} variant="outline">
              Try again
            </Button>
            <Link href="/dashboard">
              <Button>
                <span className="flex items-center">
                  <ArrowLeftIcon size={16} className="mr-2" />
                  Back to Dashboard
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
