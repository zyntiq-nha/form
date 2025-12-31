
# Zyntiq Course Sales Landing Page

This is a Next.js application built with Tailwind CSS v4 and Supabase.

## 🚀 Getting Started

### 1. Supabase Setup
1. Create a new project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in Supabase dashboard.
3. Copy the content of `supabase/schema.sql` and run it. This will create the tables and seed data.
4. Go to **Storage** and create a public bucket named `payment-proofs`.
   - Add a policy to allow public uploads (INSERT) or authenticated uploads if you prefer.
   - For demo simplicity, allow public INSERT/SELECT on the bucket.

### 2. Environment Variables
1. Rename `env.example.txt` to `.env.local`.
2. Add your **Supabase URL** and **Anon Key** from your Supabase Project Settings -> API.

### 3. Run Locally
```bash
cd zyntiq-landing
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## 🟣 Features
- **Hero Section**: Animated entry, glassmorphism effects.
- **Courses & Pricing**: Dynamic lists.
- **Enrollment Form**:
  - **Individual**: Select any courses.
  - **Basic Plan**: Max 8 courses.
  - **Standard**: Max 18 courses + 1 VAC.
  - **Premium**: All included.
- **Admin Panel**: Located at `/admin`.
  - View submissions, approve/reject students.
  - Basic login simulaton (or check code for Supabase Auth integration).

## 🎨 Theme
- **Primary**: Deep Purple `#301934`
- **Accent**: Pink/Purple Gradients
- **Font**: Geist Sans (Next.js default, similar to Inter)
