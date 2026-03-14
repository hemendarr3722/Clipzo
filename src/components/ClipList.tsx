'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthProvider';
import { ClipItem } from './ClipItem';
import { FileText, Loader2 } from 'lucide-react';

type Clip = {
  id: string;
  content: string;
  created_at: string;
  [key: string]: unknown;
};

export function ClipList() {
  const { user } = useAuth();
  const [clips, setClips] = useState<Clip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClips = async () => {
      if (!user) return;
      
      const { data, error } = await supabase
        .from('clips')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);
        
      if (!error && data) {
        setClips(data);
      }
      setLoading(false);
    };

    fetchClips();

    if (!user) return;

    // Set up realtime subscription
    const channel = supabase
      .channel('realtime:clips')
      .on(
        'postgres_changes',
        {
          event: '*', // Listen to INSERT, UPDATE, DELETE
          schema: 'public',
          table: 'clips',
          filter: `user_id=eq.${user.id}`,
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            setClips((prev) => [payload.new, ...prev]);
          } else if (payload.eventType === 'DELETE') {
            setClips((prev) => prev.filter((clip) => clip.id !== payload.old.id));
          } else if (payload.eventType === 'UPDATE') {
            setClips((prev) =>
              prev.map((clip) => (clip.id === payload.new.id ? payload.new : clip))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const handleDelete = async (id: string) => {
    // Optimistic UI update could be added here, but relying on realtime sync is cleaner for MVP
    await supabase.from('clips').delete().eq('id', id);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-gray-500">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-4" />
        <p>Loading clipboard history...</p>
      </div>
    );
  }

  if (clips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-gray-800 rounded-2xl bg-gray-900/30">
        <div className="w-16 h-16 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-6">
          <FileText className="w-8 h-8 text-gray-600" />
        </div>
        <h3 className="text-xl font-medium text-gray-300 mb-2">No clips yet</h3>
        <p className="text-gray-500 max-w-sm">
          Your clipboard is empty. Try pasting something above to sync it across all your connected devices.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {clips.map((clip) => (
        <ClipItem
          key={clip.id}
          id={clip.id}
          content={clip.content}
          createdAt={clip.created_at}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
