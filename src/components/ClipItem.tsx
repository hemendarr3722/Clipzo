'use client';

import { useState } from 'react';
import { Copy, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type ClipProps = {
  id: string;
  content: string;
  createdAt: string;
  onDelete: (id: string) => Promise<void>;
};

export function ClipItem({ id, content, createdAt, onDelete }: ClipProps) {
  const [copied, setCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(id);
  };

  return (
    <div className="group bg-gray-900 border border-gray-800 rounded-xl p-4 transition-all hover:bg-gray-800/80 hover:border-gray-700 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 overflow-hidden">
          <pre className="text-gray-300 font-mono text-sm whitespace-pre-wrap word-break-all bg-gray-950/50 p-3 rounded-lg border border-gray-800/50 max-h-[200px] overflow-y-auto custom-scrollbar">
            {content}
          </pre>
          
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatDistanceToNow(new Date(createdAt), { addSuffix: true })}</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={handleCopy}
            title="Copy to clipboard"
            className={`p-2 rounded-lg flex items-center justify-center transition-colors ${
              copied 
                ? 'bg-emerald-500/20 text-emerald-400' 
                : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/50'
            } border border-transparent`}
          >
            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
          
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            title="Delete clip"
            className="p-2 rounded-lg bg-gray-800 text-gray-400 border border-transparent hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-colors disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
