'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

type ClipInputProps = {
  onSubmit: (content: string) => Promise<void>;
};

export function ClipInput({ onSubmit }: ClipInputProps) {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    await onSubmit(content);
    setContent('');
    setIsSubmitting(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      void handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
      <div className="relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/50 transition-all shadow-xl">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste or type something here to sync... (Ctrl + Enter to send)"
          className="w-full bg-transparent text-gray-200 placeholder-gray-500 p-4 min-h-[120px] resize-y focus:outline-none scrollbar-thin"
        />
        <div className="bg-gray-800/50 px-4 py-3 flex justify-between items-center border-t border-gray-800">
          <span className="text-xs text-gray-500">
            {content.length > 0 ? `${content.length} characters` : 'Supports multi-line text, links, and code snippets.'}
          </span>
          <button
            type="submit"
            disabled={!content.trim() || isSubmitting}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            Sync
          </button>
        </div>
      </div>
    </form>
  );
}
