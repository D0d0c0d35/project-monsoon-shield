# Project Monsoon Shield

An educational hackathon prototype helping Jabalpur residents explore simulated monsoon waterlogging risks, understand how rainfall scenarios affect sample neighborhoods, and review practical preparedness guidance.

> **Important Notice:** All map markers, risk levels, rainfall scenarios, summary counts, assistant responses, and demo records in this prototype are **simulated**. This is not an official Jabalpur Municipal Corporation service and does not issue live forecasts or emergency alerts.

## Features

- **Public Landing & Guided Storytelling:** Soft warm-ivory/misty-sage light theme and deep-navy dark mode, full-width monsoon photography, and three-step overview.
- **Interactive Simulated Risk Map:** Custom SVG map of sample Jabalpur areas with clickable Low/Moderate/High risk pins, rainfall scenario controls, risk filters, and illustrative summary counts.
- **Ask Monsoon Shield (Rule-Based Demo Assistant):** Local rule-based assistant linked to the selected sample area and rainfall scenario.
- **Multilingual & RTL Support:** English, हिंदी (Hindi), मराठी (Marathi), and اردو (Urdu) with automatic `dir="rtl"` for Urdu.
- **Supabase Auth & Role-Based Portals:**
  - **Resident Dashboard:** Left-sidebar portal with Overview, Submit a Report (with private photo upload), My Reports & Timeline, Profile/Language preferences, and Request Authority Access.
  - **Authority Console:** Separate left-sidebar portal for approved `authority` and `admin` accounts with ward-scoped Report Queue, status/update controls, Assigned Wards view, and Admin-only Authority Access Request approval.

## Supabase Setup

1. **Create a Supabase Project:** Go to [supabase.com](https://supabase.com) and create a new project.
2. **Run the Database Migration:** Open the Supabase **SQL Editor** and run the contents of `supabase/migrations/001_initial_schema.sql`. This creates all tables, indexes, RLS policies, the private `report-photos` Storage bucket, and secure `SECURITY DEFINER` functions.
3. **Configure Auth:**
   - In **Authentication → Providers → Email**, ensure Email sign-up and **Confirm email** (email verification) are enabled.
   - In **Authentication → URL Configuration**, add your local dev URL (e.g. `http://localhost:5173`) to **Site URL** and **Redirect URLs**.
4. **Set Local Environment Variables:**
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from **Project Settings → API**. Never commit `.env.local` or put a `service_role` key in frontend code.
5. **Create the First Approved Admin Safely:**
   - Sign up a normal resident account in the app and verify its email.
   - In the Supabase **SQL Editor**, promote that specific user to `admin`:
     ```sql
     UPDATE public.user_roles
     SET role = 'admin', updated_at = NOW()
     WHERE user_id = (SELECT id FROM auth.users WHERE email = 'your-admin@example.com');
     ```
   - That admin can then sign in to the **Authority Console** and approve/reject pending `authority_access_requests` from the UI.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
