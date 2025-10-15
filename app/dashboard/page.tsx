import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="mb-4">Welcome to your dashboard</p>

      <Link
        href="/"
        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 inline-block"
      >
        ← Back to Home
      </Link>
    </div>
  )
}
