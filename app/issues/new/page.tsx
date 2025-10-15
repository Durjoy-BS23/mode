import Link from 'next/link'

export default function NewIssuePage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Create New Issue</h1>
      <p className="mb-4">Fill out the form to create a new issue</p>

      <Link
        href="/"
        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 inline-block"
      >
        ← Back to Home
      </Link>
    </div>
  )
}
