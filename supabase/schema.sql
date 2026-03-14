-- Users table is managed by Supabase Auth (auth.users)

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

-- Note: In order to use Supabase Realtime, you must manually enable it on the `clips` table in the Supabase Dashboard.
alter publication supabase_realtime add table clips;

-- Row Level Security (RLS)
ALTER TABLE clips ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own clips" ON clips
    FOR ALL USING (auth.uid() = user_id);

ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own devices" ON devices
    FOR ALL USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX idx_clips_user_id ON clips(user_id);
CREATE INDEX idx_clips_created_at ON clips(created_at DESC);
