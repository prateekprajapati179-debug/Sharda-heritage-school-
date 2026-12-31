import React, { useState } from 'react';
import { Calendar, Edit2, Plus, Trash2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { EventItem } from '../../types/school';
import { formatDisplayDate } from '../../services/schoolRepository';

export const EventsManager: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useSchool();
  const [editing, setEditing] = useState<EventItem | 'new' | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Annual Function');
  const [date, setDate] = useState('2027-02-15');
  const [time, setTime] = useState('09:30 AM – 12:30 PM');
  const [venue, setVenue] = useState('Main Campus Auditorium');
  const [description, setDescription] = useState('');
  const [published, setPublished] = useState(true);

  const openNew = () => {
    setTitle('');
    setCategory('Academic');
    setDate('2027-02-15');
    setTime('09:30 AM – 12:30 PM');
    setVenue('Main Campus Auditorium');
    setDescription('');
    setPublished(true);
    setEditing('new');
  };

  const openEdit = (ev: EventItem) => {
    setTitle(ev.title);
    setCategory(ev.category);
    setDate(ev.date);
    setTime(ev.time);
    setVenue(ev.venue);
    setDescription(ev.description);
    setPublished(ev.published);
    setEditing(ev);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    const payload = {
      title: title.trim(),
      category: category.trim() || 'Campus Event',
      date,
      time: time.trim(),
      venue: venue.trim(),
      description: description.trim(),
      published,
    };
    if (editing === 'new') addEvent(payload);
    else if (editing) updateEvent(editing.id, payload);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#526071]">
          Published events sync live to the Homepage and Notice Board calendar.
        </p>
        <button
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Add Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {events.map((ev) => (
          <div key={ev.id} className="border border-[#E4DFD4] bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8C6B21]">{ev.category}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                  {ev.title}
                </h3>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => openEdit(ev)}
                  className="p-1.5 text-[#526071] hover:text-[#0B1F3A]"
                  aria-label={`Edit ${ev.title}`}
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteEvent(ev.id)}
                  className="p-1.5 text-[#526071] hover:text-[#B91C1C]"
                  aria-label={`Delete ${ev.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-2 text-sm text-[#526071]">{ev.description}</p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECE2] pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[#42526B] tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-[#8C6B21]" />
                {formatDisplayDate(ev.date)} · {ev.time}
              </span>
              <button
                onClick={() => updateEvent(ev.id, { published: !ev.published })}
                className={`border px-2.5 py-1 font-medium ${
                  ev.published
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#526071]'
                }`}
              >
                {ev.published ? 'Published' : 'Hidden'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg border border-[#E4DFD4] bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-4 text-white">
              <h3 className="font-serif text-lg font-medium">
                {editing === 'new' ? 'Add School Event' : 'Edit Event'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5 text-[#CBD5E1]" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Event Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Category</label>
                  <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Date *</label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Timing</label>
                  <input
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Venue</label>
                  <input
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-[#172233]">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                Publish on public website
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#E4DFD4] bg-[#FAF9F6] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#334155]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]"
              >
                Save Event
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
