# Handwriting Cloud MVP

A polished Next.js + Supabase starter for your hosted handwriting app.

## What is already wired in

- Next.js App Router structure
- iPad-first UI with very light text and clean panels
- Supabase-ready auth setup
- Email/password + Google login placeholders
- Single owner model
- Admins with different tiers
- Private email vs public contact email
- Share visibility per handwriting set:
  - private
  - link
  - public
  - people
- Light and dark dot paper templates from the uploaded PDF assets
- Simple dashboard with role chips and permission logic
- Baseline-aware document preview concept

## Owner model

This project is designed around **one real owner**.

How it works:
1. Set `OWNER_EMAIL` in your environment.
2. The first user who signs up with that email becomes `owner`.
3. Their login email stays private.
4. Their public contact email can be shown as a separate value, like `simon@gmail.com`.

This matches your requirement:
- real login email: `wasgeht347@gmail.com`
- public owner contact shown to users: `simon@gmail.com`

## Admin model

Admins can have tiers:
- `support`
- `content`
- `super`

Suggested meaning:
- `support`: user help, reports, soft moderation
- `content`: shared set review, public gallery control
- `super`: stronger internal admin rights, but still not owner

Only the owner can:
- manage paper backgrounds
- change the public owner email
- promote or demote admins
- touch owner-only settings

## Run locally

```bash
npm install
npm run dev
```

## Supabase setup

1. Create a Supabase project.
2. Enable Email auth.
3. Enable Google provider in Auth.
4. Run `db/schema.sql` in the SQL editor.
5. Add the environment values from `.env.example`.
6. Deploy to Vercel.

## Notes

- The current UI is intentionally lightweight and elegant instead of copy-heavy.
- This is the hosted foundation, not the full handwriting engine yet.
- The next step after this starter is the actual drawing/upload/render pipeline with:
  - glyph storage
  - paper snapping
  - baseline fitting
  - PDF generation
  - import from image/PDF + typed transcript
