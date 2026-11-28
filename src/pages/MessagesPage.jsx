import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { timeAgo } from '../lib/constants';

export default function MessagesPage() {
  const { user, allUsers } = useAuth();
  const { messages, sendMessage } = useData();

  const peers = allUsers.filter((u) => u.id !== user.id);
  const [selectedPeer, setSelectedPeer] = useState(peers[0] || null);
  const [text, setText] = useState('');

  const thread = selectedPeer
    ? messages.filter(
        (m) =>
          (m.sender_id === user.id && m.recipient_id === selectedPeer.id) ||
          (m.sender_id === selectedPeer.id && m.recipient_id === user.id)
      )
    : [];

  function handleSend(e) {
    e.preventDefault();
    if (!text.trim() || !selectedPeer) return;
    sendMessage({
      sender: user,
      recipient_id: selectedPeer.id,
      content: text.trim(),
    });
    setText('');
  }

  return (
    <DashboardLayout
      title="Exchange & Partnership Messages"
      subtitle="Coordinate pickups, returns, and workshop logistics directly"
    >
      <div className="card overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[460px]">
        <div className="md:col-span-4 border-r border-navy-100 divide-y divide-navy-100">
          {peers.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPeer(p)}
              className={`w-full text-left p-4 hover:bg-navy-50 transition-colors ${
                selectedPeer?.id === p.id ? 'bg-electric-500/10' : ''
              }`}
            >
              <p className="font-bold text-sm text-navy-900">{p.full_name}</p>
              <p className="text-xs text-navy-500">{p.college} • {p.role.replace('_', ' ')}</p>
            </button>
          ))}
        </div>

        <div className="md:col-span-8 flex flex-col justify-between">
          <div className="p-4 border-b border-navy-100 bg-navy-50/50 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-electric-600" />
            <span className="font-bold text-sm text-navy-900">
              {selectedPeer ? selectedPeer.full_name : 'Select a conversation'}
            </span>
          </div>

          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-80">
            {thread.length === 0 ? (
              <p className="text-sm text-navy-400 text-center py-10">
                Start a conversation about hardware pickup or workshop planning.
              </p>
            ) : (
              thread.map((m) => {
                const mine = m.sender_id === user.id;
                return (
                  <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                        mine ? 'bg-electric-500 text-white' : 'bg-navy-100 text-navy-900'
                      }`}
                    >
                      <p>{m.content}</p>
                      <p className={`text-[10px] mt-1 ${mine ? 'text-blue-100' : 'text-navy-500'}`}>
                        {timeAgo(m.created_at)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-navy-100 flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a message..."
              className="input-field py-2.5"
            />
            <button type="submit" className="btn-primary btn-sm px-4">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
