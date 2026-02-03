import React, { useState } from 'react';
import { Send, Paperclip, Smile, Mic } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
interface MessageInputProps {
  onSend: (message: string) => void;
}
export function MessageInput({ onSend }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage('');
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-slate-400 hover:text-primary-600 rounded-full">

        <Paperclip className="h-5 w-5" />
      </Button>

      <div className="flex-1 relative">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="w-full h-12 pl-4 pr-10 bg-slate-50 border-none rounded-full focus:ring-2 focus:ring-primary-500/20 focus:bg-white transition-all text-sm" />

        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-yellow-500 transition-colors">

          <Smile className="h-5 w-5" />
        </button>
      </div>

      {message.trim() ?
      <Button
        type="submit"
        variant="primary"
        size="icon"
        className="rounded-full h-12 w-12 shadow-primary-500/30">

          <Send className="h-5 w-5 ml-0.5" />
        </Button> :

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-slate-400 hover:text-primary-600 rounded-full">

          <Mic className="h-5 w-5" />
        </Button>
      }
    </form>);

}