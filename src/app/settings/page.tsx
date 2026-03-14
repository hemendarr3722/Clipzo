'use client';

import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/components/AuthProvider';
import { LogOut, Save, User, Clock, ShieldAlert } from 'lucide-react';

export default function SettingsPage() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400 font-medium mb-12">Manage your account and app preferences.</p>

        <div className="space-y-8">
          <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-200">
              <User className="w-5 h-5 text-blue-400" /> Account
            </h2>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full bg-gray-800/50 border border-gray-700/50 rounded-lg py-2.5 px-4 text-gray-300 cursor-not-allowed"
              />
            </div>
            <button
              onClick={signOut}
              className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </section>

          <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-200">
              <Clock className="w-5 h-5 text-emerald-400" /> Expiration Settings
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Choose how long your clips remain active before they are automatically deleted from the server.
            </p>
            <div className="space-y-3">
              {['1 Hour', '24 Hours', '7 Days', 'Never Expire'].map((option, idx) => (
                <label key={option} className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 hover:bg-gray-800/50 cursor-pointer transition-colors group">
                  <input
                    type="radio"
                    name="expiration"
                    defaultChecked={idx === 1}
                    className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 focus:ring-blue-500 focus:ring-offset-gray-900"
                  />
                  <span className="text-gray-300 group-hover:text-white transition-colors">{option}</span>
                </label>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-800">
             <button className="px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </div>
          </section>
          
          <section className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-red-400 mb-2 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Danger Zone
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Permanently delete all your clipboard history. This action cannot be undone.
            </p>
            <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors">
              Delete All History
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
