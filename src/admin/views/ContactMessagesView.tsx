import React, { useState } from 'react';
import { Mail, Trash2, CheckCircle, Clock } from 'lucide-react';
import { db } from '../../services/db';

export const ContactMessagesView: React.FC = () => {
  const [messages, setMessages] = useState(db.getContactMessages());

  const handleToggleRead = (id: string) => {
    const updated = messages.map((m: any) => m.id === id ? { ...m, read: !m.read } : m);
    db.saveContactMessages(updated);
    setMessages(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this message?')) {
      const updated = messages.filter((m: any) => m.id !== id);
      db.saveContactMessages(updated);
      setMessages(updated);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
        <p className="text-sm text-slate-400">View and manage inquiries received from the public contact form.</p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
            No contact messages received yet.
          </div>
        ) : (
          messages.map((msg: any) => (
            <div key={msg.id} className={`p-6 rounded-3xl bg-slate-900 border ${msg.read ? 'border-slate-800' : 'border-indigo-500/50 bg-indigo-950/10'} shadow-xl space-y-4`}>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base">{msg.fullName}</h3>
                    <p className="text-xs text-indigo-400">{msg.email} {msg.company ? `• ${msg.company}` : ''}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-slate-950 text-slate-300 text-xs border border-slate-800">
                    {msg.service} ({msg.budget})
                  </span>
                  <button
                    onClick={() => handleToggleRead(msg.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${msg.read ? 'bg-slate-800 text-slate-400' : 'bg-indigo-600 text-white'}`}
                  >
                    {msg.read ? 'Read' : 'Mark as Read'}
                  </button>
                  <button onClick={() => handleDelete(msg.id)} className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-slate-300 text-sm bg-slate-950 p-4 rounded-2xl border border-slate-800">
                {msg.message}
              </p>

              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Received: {new Date(msg.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
