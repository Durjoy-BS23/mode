// Data Access Layer (DAL)
import { db } from '@/db'
import { getSession } from './auth'
import { eq } from 'drizzle-orm'
import { cache } from 'react'
import { issues, users } from '@/db/schema'
import { mockDelay } from './utils'
import { unstable_cacheTag as cacheTag } from 'next/cache'

// Current user
export const getCurrentUser = cache(async () => {
  const session = await getSession()
  if (!session) return null

  // This is a temporary “hack” to avoid making DB queries during static build (Next.js prerendering).
  if (
    typeof window === 'undefined' &&
    process.env.NEXT_PHASE === 'phase-production-build'
  ) {
    return null
  }

  await mockDelay(700)
  try {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1)

    return result[0] || null
  } catch (error) {
    console.error('Error getting user by ID:', error)
    return null
  }
})

// Get user by email
export const getUserByEmail = cache(async (email: string) => {
  try {
    const result = await db.select().from(users).where(eq(users.email, email))
    return result[0] || null
  } catch (error) {
    console.error('Error getting user by email:', error)
    return null
  }
})

// Cached function that fetches issues by userId
async function getIssuesByUserId(userId: string) {
  'use cache'
  cacheTag('issues')
  await mockDelay(700)
  const result = await db.query.issues.findMany({
    where: eq(issues.userId, userId),
    with: {
      user: true,
    },
    orderBy: (issues, { desc }) => [desc(issues.createdAt)],
  })
  return result
}

// Cached function that fetches a single issue by id
async function getIssueById(id: number) {
  'use cache'
  cacheTag('issues')
  await mockDelay(700)
  const result = await db.query.issues.findFirst({
    where: eq(issues.id, id),
    with: {
      user: true,
    },
  })
  return result
}

// Fetcher functions for React Query
export async function getIssue(id: number) {
  const user = await getCurrentUser()
  if (!user) {
    return null
  }

  try {
    const result = await getIssueById(id)

    // Verify ownership - return null if user doesn't own this issue
    if (result && result.userId !== user.id) {
      return null
    }

    return result
  } catch (error) {
    console.error(`Error fetching issue ${id}:`, error)
    throw new Error('Failed to fetch issue')
  }
}

export async function getIssues() {
  const user = await getCurrentUser()
  if (!user) {
    return []
  }

  try {
    return await getIssuesByUserId(user.id)
  } catch (error) {
    console.error('Error fetching issues:', error)
    throw new Error('Failed to fetch issues')
  }
}
