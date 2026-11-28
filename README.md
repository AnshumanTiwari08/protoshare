# ProtoShare — Share Hardware. Build Innovation.

ProtoShare is a collaborative hardware-sharing, equipment exchange, and campus workshop partnership platform for students, technical clubs, schools, and colleges.

## Features Implemented
- **Landing Page**: Hero, How It Works, Hardware Categories, Campus Partnership Program, Workshop Exchange, Why ProtoShare, Featured Equipment & Clubs, Sample Testimonials, CTA & Footer.
- **Authentication & Role-Based Access**: Sign up (Student, Club/Group, College/School), Login (with 1-click Demo Personas), Forgot Password, Protected Routes, Profile Editing.
- **Hardware Marketplace**: 10 equipment categories, search, college/location/price/availability filters, sorting, and owner CRUD.
- **Borrowing & Exchange System**: Request hardware with transparent deposit & damage policies, approve/reject, confirm pickup & return (with live inventory updates), report damage/disputes, leave reviews.
- **Campus Connect & Partnerships**: Institution profiles, cross-campus collaboration toggle, Campus Partnership Program (Normal Rental, Workshop Exchange, Community Learning), proposal & acceptance flow.
- **Workshop Management**: Equipment checklists, schedules, participant registration, attendance tracking, status transitions, and institution completion confirmation.
- **In-App Notifications, Messaging & Admin Console**: Real-time demo notifications, direct messaging, and admin verification/report resolution.

## Quick Start (Demo Mode)
Demo Mode is enabled by default (`VITE_DEMO_MODE=true` in `.env`) with persistent `localStorage` state so you can test the full end-to-end flow immediately:
```bash
npm install
npm run dev
```

## Connecting Real Supabase Backend
1. Create a Supabase project at https://supabase.com.
2. Run `supabase/schema.sql` in the Supabase SQL Editor to create all 18 tables, indexes, and RLS policies.
3. Update `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_DEMO_MODE=false
```
4. Restart the dev server (`npm run dev`).
