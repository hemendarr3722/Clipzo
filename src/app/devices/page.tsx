'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';
import { Laptop, Smartphone, Monitor, Clock, Loader2, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type Device = {
  id: string;
  device_name: string;
  platform: string;
  last_seen: string;
};

export default function DevicesPage() {
  const { user } = useAuth();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevices = async () => {
      if (!user) return;
      
      const { data, error } = await supabase
        .from('devices')
        .select('*')
        .eq('user_id', user.id)
        .order('last_seen', { ascending: false });

      if (!error && data) {
        setDevices(data);
      }
      setLoading(false);
    };

    fetchDevices();
  }, [user]);

  const removeDevice = async (id: string) => {
    if (!user) return;
    setDevices(prev => prev.filter(d => d.id !== id));
    await supabase.from('devices').delete().eq('id', id);
  };

  const registerCurrentDevice = async () => {
    if (!user) return;
    
    // Very basic client side fingerprinting for MVP
    const userAgent = navigator.userAgent;
    let platform = 'Desktop';
    if (/android/i.test(userAgent)) platform = 'Android';
    else if (/iphone|ipad|ipod/i.test(userAgent)) platform = 'iOS';

    const deviceName = `${platform} Browser`;

    const { error } = await supabase.from('devices').insert([
      {
        user_id: user.id,
        device_name: deviceName,
        platform: platform,
        last_seen: new Date().toISOString()
      }
    ]);

    if (!error) {
      // reload
      const { data } = await supabase.from('devices').select('*').eq('user_id', user.id).order('last_seen', { ascending: false });
      if (data) setDevices(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Connected Devices</h1>
            <p className="text-gray-400 font-medium">Manage the devices connected to your Clipzo account.</p>
          </div>
          <button 
            onClick={registerCurrentDevice}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors"
          >
            Register Current Device
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : devices.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-gray-800 rounded-2xl bg-gray-900/30">
            <Monitor className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-300 mb-2">No devices registered</h3>
            <p className="text-gray-500 mb-6">You haven&apos;t explicitly registered any devices yet.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {devices.map(device => (
              <div key={device.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center">
                    {device.platform === 'iOS' || device.platform === 'Android' ? (
                      <Smartphone className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <Laptop className="w-6 h-6 text-blue-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{device.device_name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Last seen {formatDistanceToNow(new Date(device.last_seen), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeDevice(device.id)}
                  className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
