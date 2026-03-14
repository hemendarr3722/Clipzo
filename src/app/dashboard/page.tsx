'use client';

import { Navbar } from '@/components/Navbar';
import { ClipInput } from '@/components/ClipInput';
import { ClipList } from '@/components/ClipList';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';

export default function DashboardPage() {
  const { user } = useAuth();

  const handleAddClip = async (content: string) => {
    if (!user) return;
    
    // In MVP, we set no explicit expiration by default, or you can implement a 24h default.
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    const { error } = await supabase.from('clips').insert([
      {
        user_id: user.id,
        content,
        type: 'text',
        expires_at: expiresAt.toISOString(),
      },
    ]);

    if (error) {
      console.error('Failed to insert clip:', error);
      alert('Failed to sync clip. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-2">Clipboard</h1>
          <p className="text-gray-400 font-medium">Any text you paste here syncs instantly to all your devices.</p>
        </div>

        <div className="mb-12 relative z-10">
          <ClipInput onSubmit={handleAddClip} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">History</h2>
            <span className="text-xs bg-gray-800 text-gray-400 px-3 py-1 rounded-full border border-gray-700">
              Live updates active
            </span>
          </div>
          <ClipList />
        </div>
      </main>
    </div>
  );
}
