import Link from 'next/link'

export default async function IssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue #{id}</h1>
      <p className="mb-4">Viewing details for issue {id}</p>

      <div className="flex gap-2">
        <Link
          href="/"
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          ← Back to Home
        </Link>

        <Link
          href={`/issues/${id}/edit`}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Edit Issue
        </Link>
      </div>
    </div>
  )
}
