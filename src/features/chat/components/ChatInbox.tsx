import { useMemo, useState } from 'react';
import { MessageSquare, Paperclip, Phone, Search, Send } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { callContact } from '@/lib/contact';
import { relativeTime } from '@/lib/format';
import type { ChatMessage, ChatThread } from '@/lib/chat/types';
import type { UserRole } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ChatInboxProps {
  threads: ChatThread[];
  active: ChatThread | null;
  viewerRole: UserRole;
  accent?: 'emerald' | 'sky' | 'violet';
  onSelect: (id: string) => void;
  onSend: (text: string) => void;
  emptyTitle?: string;
}

function isOwnMessage(msg: ChatMessage, viewerRole: UserRole): boolean {
  if (msg.senderRole) return msg.senderRole === viewerRole;
  return msg.from === 'me';
}

export function ChatInbox({
  threads,
  active,
  viewerRole,
  accent = 'emerald',
  onSelect,
  onSend,
  emptyTitle = 'Sélectionnez une conversation',
}: ChatInboxProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return threads;
    return threads.filter(
      (t) =>
        t.contactName.toLowerCase().includes(q) ||
        t.lastMessage.toLowerCase().includes(q) ||
        t.orderRef?.toLowerCase().includes(q),
    );
  }, [threads, query]);

  const bubbleMe =
    accent === 'violet'
      ? 'bg-violet-600 text-white'
      : accent === 'sky'
        ? 'bg-sky-600 text-white'
        : 'bg-emerald-600 text-white';

  const handleSend = () => {
    if (!draft.trim()) return;
    onSend(draft);
    setDraft('');
  };

  return (
    <div className="grid min-h-[520px] gap-4 lg:grid-cols-[300px_1fr]">
      <div className="card-surface flex flex-col overflow-hidden">
        <div className="border-b border-subtle p-3">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              className="pl-9"
              placeholder="Rechercher…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map((t) => {
            const unread = t.unread[viewerRole] ?? 0;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelect(t.id)}
                className={cn(
                  'flex w-full gap-3 border-b border-subtle p-4 text-left transition-colors',
                  active?.id === t.id ? 'bg-elevated/80' : 'hover:bg-elevated/40',
                )}
              >
                {t.contactAvatar ? (
                  <img
                    src={t.contactAvatar}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-elevated text-sm font-semibold">
                    {t.contactName[0]}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-primary">{t.contactName}</span>
                    <span className="shrink-0 text-[10px] text-muted">
                      {relativeTime(t.lastAt)}
                    </span>
                  </div>
                  {t.orderRef && (
                    <p className="font-mono text-[10px] text-muted">{t.orderRef}</p>
                  )}
                  <p className="truncate text-sm text-muted">{t.lastMessage}</p>
                </div>
                {unread > 0 && (
                  <span
                    className={cn(
                      'flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white',
                      accent === 'violet'
                        ? 'bg-violet-600'
                        : accent === 'sky'
                          ? 'bg-sky-600'
                          : 'bg-emerald-600',
                    )}
                  >
                    {unread}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card-surface flex flex-col overflow-hidden">
        {!active ? (
          <EmptyState icon={MessageSquare} title={emptyTitle} description="" />
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-subtle p-4">
              <div className="flex items-center gap-3">
                {active.contactAvatar && (
                  <img
                    src={active.contactAvatar}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-semibold text-primary">{active.contactName}</p>
                  <p className="text-xs text-muted">{active.contactSubtitle}</p>
                </div>
              </div>
              {active.contactPhone && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => callContact(active.contactPhone!)}
                >
                  <Phone className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
              {active.messages.map((msg) => {
                const own = isOwnMessage(msg, viewerRole);
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      'max-w-[85%] rounded-2xl px-4 py-2 text-sm',
                      own ? cn('ml-auto', bubbleMe) : 'bg-elevated text-primary',
                    )}
                  >
                    {!own && msg.senderName && (
                      <p className="mb-0.5 text-[10px] font-semibold opacity-70">
                        {msg.senderName}
                      </p>
                    )}
                    {msg.text}
                    <p
                      className={cn(
                        'mt-1 text-[10px]',
                        own ? 'opacity-80' : 'text-muted',
                      )}
                    >
                      {relativeTime(msg.at)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-2 border-t border-subtle p-3">
              <Button type="button" variant="ghost" size="icon" aria-label="Pièce jointe">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                className="flex-1"
                placeholder="Votre message…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <Button
                type="button"
                size="icon"
                className={bubbleMe}
                onClick={handleSend}
                aria-label="Envoyer"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
