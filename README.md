# router.refresh() invalidates cached dynamic data for other routes

Minimal reproduction for a Next.js App Router issue: `router.refresh()` on `/a`
makes `/b` refetch on the next `<Link>` navigation, although
`experimental.staleTimes.dynamic` (120 s) has not expired.

## Setup

```bash
npm install
npm run build
npm run start
```

The client cache only behaves this way in a production build (`next start`).

## Steps

Both `/a` and `/b` are dynamic (`await connection()`) and wait 1.5 s on the
server. Each has a `loading.tsx`. The `<h1>` shows the server render time.

Control run (no refresh):

1. Open `http://localhost:3000/a`.
2. Click **Go to B**. The loading state shows for about 1.5 s, then `/b` renders. Note the timestamp.
3. Click **Go to A**. `/a` appears instantly from the client cache.
4. Click **Go to B**. `/b` appears instantly with the same timestamp as in step 2.

Run with refresh (fresh tab or private window):

1. Open `http://localhost:3000/a`.
2. Click **Go to B**. Note the timestamp.
3. Click **Go to A**. `/a` appears instantly from the client cache.
4. Click **Refresh A**. `/a` is refetched (new timestamp), as expected.
5. Within 120 s of step 2, click **Go to B**.

**Expected:** `/b` appears instantly with the same timestamp as in step 2,
because only `/a` was refreshed.

**Actual:** the loading state appears, `/b` is fetched from the server again and
shows a new timestamp.
