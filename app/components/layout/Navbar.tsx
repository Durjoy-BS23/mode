import Link from 'next/link'
import Button from '../ui/Button'
import ThemeToggle from '../ThemeToggle'

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 dark:border-dark-border-subtle bg-background text-foreground">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-bold hover:text-purple-600 transition-colors"
          >
            Mode
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              href="/features"
              className="font-medium hover:text-purple-600"
            >
              Features
            </Link>
            <Link href="/pricing" className="font-medium hover:text-purple-600">
              Pricing
            </Link>
            <Link href="/faq" className="font-medium hover:text-purple-600">
              FAQ
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="flex items-center space-x-4">
            <Link href="/signin">
              <Button variant="outline">Sign in</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign up</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
