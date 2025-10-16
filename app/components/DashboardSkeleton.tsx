export default function DashboardSkeleton() {
  return (
    <div className="animate-pulse min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
      {/* Header skeleton: simulating the page title and New Issue button */}
      <div className="flex items-center justify-between mb-8">
        <div className="h-8 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="h-10 w-36 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
      {/* Skeleton for issues list */}
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg">
        {/* Header row skeleton */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="col-span-5 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="col-span-2 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="col-span-2 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="col-span-3 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
        {/* Issue row skeletons */}
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center"
            >
              <div className="col-span-5 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="col-span-2 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="col-span-2 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="col-span-3 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
