# After Movie voting — install steps

1. Copy the folders in this package into `phoenix-website/` (same paths). Two files REPLACE existing ones: `components/SiteHeader.jsx` and `components/admin/AdminSidebar.jsx` (each only gains one nav link).
2. Supabase → SQL Editor → run `supabase/schema_phase12.sql`.
3. (Optional) env vars: VOTE_HASH_SALT, VOTE_MAX_PER_IP_10MIN (default 40), VOTE_MAX_VOTERS_PER_IP_PER_VIDEO (default 15).
4. In Google Drive set every video to "Anyone with the link" → Viewer.
5. Admin → After Movie → "Import from registrations" (category slug), add captions, tick Published.
6. Share each candidate's link from the "Copy link" button: /after-movie/<slug>.
