import { ArrowLeftIcon } from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'
import NewIssue from '@/app/components/NewIssue'

export default async function NewIssuePage() {
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Link
        href="/dashboard"
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-6 transition-colors"
      >
        <ArrowLeftIcon size={16} className="mr-1" />
        Back to Dashboard
      </Link>

      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-50">
        Create New Issue
      </h1>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg p-6">
        <Suspense
          fallback={
            <div className="text-gray-600 dark:text-gray-400">Loading...</div>
          }
        >
          <NewIssue />
        </Suspense>
      </div>
    </div>
  )
}
