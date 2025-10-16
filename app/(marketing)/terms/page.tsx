import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service — Mode',
  description: 'The terms and conditions for using the Mode application.',
}

export default function TermsOfServicePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
        Last updated on October 16, 2025
      </p>

      <div className="prose dark:prose-invert space-y-2">
        <h2>1. Acceptance of Terms</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            By accessing or using Mode (the &quot;Service&quot;), you agree to
            be bound by these Terms of Service (the &quot;Terms&quot;). If you
            do not agree to these Terms, do not use the Service.
          </li>
        </ul>

        <h2>2. Your Account</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You are responsible for maintaining the confidentiality of your
            account credentials and for all activities that occur under your
            account. You must promptly notify us of any unauthorized use of your
            account.
          </li>
        </ul>

        <h2>3. Acceptable Use</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You agree not to misuse the Service. This includes, but is not
            limited to: attempting to gain unauthorized access, interfering with
            other users, or using the Service for any unlawful purpose.
          </li>
        </ul>

        <h2>4. Content</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You retain ownership of the content you create within the Service.
            By submitting content, you grant us a non-exclusive license to store
            and process it solely for the purpose of operating the Service.
          </li>
        </ul>

        <h2>5. Privacy</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Your use of the Service is also governed by our privacy practices.
            We use cookies and JSON Web Tokens (JWT) to provide authentication
            and maintain sessions. See the project README for implementation
            details.
          </li>
        </ul>

        <h2>6. Availability and Changes</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            We may modify, suspend, or discontinue parts or all of the Service
            at any time without prior notice. We are not liable for any
            modification, suspension, or discontinuation.
          </li>
        </ul>

        <h2>7. Disclaimer of Warranties</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            The Service is provided &quot;as is&quot; and &quot;as
            available&quot; without warranties of any kind, either express or
            implied, including but not limited to implied warranties of
            merchantability, fitness for a particular purpose, and
            non-infringement.
          </li>
        </ul>

        <h2>8. Limitation of Liability</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            To the maximum extent permitted by law, in no event shall we be
            liable for any indirect, incidental, special, consequential, or
            punitive damages, or any loss of profits or revenues.
          </li>
        </ul>

        <h2>9. Termination</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            We may suspend or terminate your access to the Service if we
            reasonably believe you have violated these Terms.
          </li>
        </ul>

        <h2>10. Governing Law</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            These Terms are governed by and construed in accordance with the
            laws of your local jurisdiction, without regard to its conflict of
            law principles.
          </li>
        </ul>

        <h2>11. Contact</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            For questions about these Terms, please open an issue on the project
            repository or contact the maintainers via GitHub.
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <Link href="/" className="text-purple-600 hover:text-purple-700">
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
