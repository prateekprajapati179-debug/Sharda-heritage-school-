import React, { useMemo, useState } from 'react';
import { Bell, CheckCheck, Plus } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { AppNotification, UserRole } from '../../types/ecosystem';
import { formatDisplayDate } from '../../services/schoolRepository';

export const NotificationsModule: React.FC<{
  role: UserRole;
  canBroadcast?: boolean;
}> = ({ role, canBroadcast = false }) => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    addNotification,
  } = useEcosystem();

  const [categoryFilter, setCategoryFilter] = useState<'All' | AppNotification['category']>('All');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<AppNotification['category']>('Announcement');

  const roleNotifications = useMemo(
    () =>
      notifications
        .filter((n) => n.targetRoles.includes(role))
        .filter((n) => categoryFilter === 'All' || n.category === categoryFilter),
    [notifications, role, categoryFilter]
  );

  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    addNotification({
      title: title.trim(),
      message: message.trim(),
      category,
      targetRoles: ['admin', 'principal', 'teacher', 'parent', 'student'],
    });
    setTitle('');
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border border-[#E4DFD4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1">
          {(['All', 'Announcement', 'Examination', 'Homework', 'Admission', 'Fee', 'Event'] as const).map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium ${
                  categoryFilter === cat ? 'bg-[#0B1F3A] text-white' : 'bg-[#FAF9F6] text-[#42526B]'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
        <button
          onClick={() => markAllNotificationsRead(role)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21] whitespace-nowrap"
        >
          <CheckCheck className="h-4 w-4" />
          <span>Mark All Read ({unreadCount})</span>
        </button>
      </div>

      {canBroadcast && (
        <form onSubmit={handleBroadcast} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Plus className="h-4 w-4 text-[#8C6B21]" />
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Send Local Demo Notification
            </h3>
          </div>
          <p className="text-xs text-[#64748B]">
            Displayed strictly inside local role portals. External SMS, email, and push delivery require backend notification gateway setup.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Notification headline"
              className="sm:col-span-2 border border-[#CBD5E1] px-3 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AppNotification['category'])}
              className="border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option>Announcement</option>
              <option>Examination</option>
              <option>Homework</option>
              <option>Admission</option>
              <option>Fee</option>
              <option>Event</option>
            </select>
          </div>
          <input
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Brief notification message..."
            className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
          />
          <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">
            Publish Demo Alert
          </button>
        </form>
      )}

      <div className="divide-y divide-[#E4DFD4] border border-[#E4DFD4] bg-white">
        {roleNotifications.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-[#64748B]">
            No notifications in this category.
          </div>
        ) : (
          roleNotifications.map((n) => (
            <div
              key={n.id}
              className={`flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
                n.read ? 'bg-white' : 'bg-[#FAF9F6]'
              }`}
            >
              <div className="flex items-start gap-3">
                <Bell
                  className={`mt-1 h-4 w-4 shrink-0 ${
                    n.read ? 'text-[#94A3B8]' : 'text-[#8C6B21]'
                  }`}
                />
                <div>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {n.category} · {formatDisplayDate(n.createdAt)} {!n.read && '· Unread'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{n.title}</p>
                  <p className="mt-0.5 text-xs text-[#42526B]">{n.message}</p>
                </div>
              </div>
              {!n.read && (
                <button
                  onClick={() => markNotificationRead(n.id)}
                  className="text-xs font-medium text-[#0B1F3A] underline underline-offset-2 shrink-0"
                >
                  Mark Read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
