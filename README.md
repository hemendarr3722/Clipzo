# Clipzo MVP

Clipzo is a modern SaaS-style web app allowing users to instantly paste text on one device and access it on another in real-time. It uses Next.js 14, Supabase (PostgreSQL, Auth, Realtime), and Tailwind CSS for a premium UI.

## Features
- **Cross-device sync**: Paste on one device, instantly appears on another.
- **Supabase Realtime**: Instant WebSocket-based UI updates.
- **Authentication**: Secure per-user clipboards.
- **Copy & Delete**: Integrated clipboard copying and immediate deletion.
- **Expiration Settings UI**: Prepared UI for configuring clip expiration.
- **Device Management**: View registered devices across iOS, Android, and Desktop.

## Architecture
- **Frontend**: Next.js 14 (App Router)
- **Styling**: TailwindCSS via Lucide icons for rich aesthetics and dark-mode glassmorphism.
- **Backend & Database**: Supabase providing PostgreSQL and Row Level Security for isolated user data.
- **Realtime sync**: Supabase Realtime subscriptions in React Context/Hooks.
- **Hosting**: Designed for Vercel.

## Setup Instructions

### 1. Supabase Initialization
Create a new project on [Supabase.com](https://supabase.com/).
Navigate to the SQL Editor and run the following schema snippet:

```sql
-- Devices Table
CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    device_name TEXT NOT NULL,
    platform TEXT,
    last_seen TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Clips Table
CREATE TABLE clips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    type TEXT DEFAULT 'text',
    source_device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ
);

-- MUST DO: Enable real-time for clips table
alter publication supabase_realtime add table clips;

-- Row Level Security (RLS) policies
ALTER TABLE clips ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users access own clips" ON clips FOR ALL USING (auth.uid() = user_id);

ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users access own devices" ON devices FOR ALL USING (auth.uid() = user_id);
```

### 2. Environment Variables
Copy the `.env.local` template (or create one) at the root and fill in your Supabase variables from *Project Settings > API*:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Local Development
Install dependencies and run:
```bash
npm install
npm run dev
```

### 4. Deployment to Vercel
- Push this repository to GitHub.
- Import the project into Vercel.
- Under Environment Variables in Vercel, securely add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Click Deploy. Vercel will automatically build the Next.js App Router application.
