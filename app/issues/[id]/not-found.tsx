import Link from 'next/link'
import Button from '@/app/components/ui/Button'
import { ArrowLeftIcon, AlertCircleIcon } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg p-8">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-red-100 dark:bg-red-900/20 p-3">
              <AlertCircleIcon
                className="h-8 w-8 text-red-600 dark:text-red-400"
                aria-hidden="true"
              />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">
            Issue Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The issue you&apos;re looking for doesn&apos;t exist or you
            don&apos;t have permission to view it.
          </p>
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
  )
}
