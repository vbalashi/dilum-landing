# Historical 2000nl waitlist

The 2000nl landing offers direct access to the application. The studio Pages
Function returns HTTP 410 for `/api/waitlist`. Published links to
`/2000nl/#waitlist` still reach the application button. The legacy Pages
site has a separate rollout for its redirect and intake closure.

Historical signups are held in the existing EU Cloudflare D1
`waitlist_signups` table. Each row represents a request and records email,
learning language, interests, early-testing preference, and timestamps.
The separate retention Worker deletes rows after 12 months from
`updated_at`. Removal requests go to `nik@dilum.io`.

Operators can read historical requests in the Cloudflare dashboard. Use
`npm run test:waitlist` to verify that the studio endpoint returns 410
without accessing D1.
