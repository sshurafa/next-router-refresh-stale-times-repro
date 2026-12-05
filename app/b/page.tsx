import Link from 'next/link'
import { connection } from 'next/server'

export default async function PageB() {
  await connection()
  await new Promise((resolve) => setTimeout(resolve, 1500))

  return (
    <main>
      <h1>B rendered at {new Date().toISOString()}</h1>
      <Link href="/a">Go to A</Link>
    </main>
  )
}
