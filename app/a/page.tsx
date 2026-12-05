import Link from 'next/link'
import { connection } from 'next/server'
import { RefreshButton } from '../refresh-button'

export default async function PageA() {
  await connection()
  await new Promise((resolve) => setTimeout(resolve, 1500))

  return (
    <main>
      <h1>A rendered at {new Date().toISOString()}</h1>
      <Link href="/b">Go to B</Link>
      <RefreshButton />
    </main>
  )
}
