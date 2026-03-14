'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clipboard, User as UserIcon, LogOut, Settings, Smartphone, LayoutDashboard } from 'lucide-react';
import { useAuth } from './AuthProvider';

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/devices', label: 'Devices', icon: Smartphone },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center transition-colors group-hover:bg-blue-500/20">
                <Clipboard className="w-5 h-5 text-blue-400" />
              </div>
              <span className="font-bold text-lg hidden sm:block">Clipzo</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-gray-800 text-white shadow-sm' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-800/50 border border-gray-700/50">
              <UserIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300 truncate max-w-[150px]">
                {user?.email}
              </span>
            </div>
            <button
              onClick={signOut}
              className="p-2 text-gray-400 hover:text-white hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
