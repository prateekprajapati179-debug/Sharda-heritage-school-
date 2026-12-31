import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, RotateCcw, Search } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { formatDisplayDate } from '../../services/schoolRepository';

export const LibraryModule: React.FC<{ canManage?: boolean }> = ({ canManage = true }) => {
  const { books, bookIssues, addLibraryBook, issueBook, returnBook } = useEcosystem();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('Science');
  const [newCopies, setNewCopies] = useState(4);

  const [issueBookId, setIssueBookId] = useState(books[0]?.id || '');
  const [borrower, setBorrower] = useState('');
  const [borrowerRole, setBorrowerRole] = useState<'Student' | 'Teacher'>('Student');

  const categories = useMemo(() => ['All', ...Array.from(new Set(books.map((b) => b.category)))], [books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      const mc = category === 'All' || b.category === category;
      const mq =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q);
      return mc && mq;
    });
  }, [books, query, category]);

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim()) return;
    addLibraryBook({
      isbn: `DEMO-978-${Math.floor(10 + Math.random() * 89)}`,
      title: newTitle.trim(),
      author: newAuthor.trim(),
      category: newCategory,
      shelfLocation: 'D-01',
      totalCopies: Number(newCopies) || 1,
    });
    setNewTitle('');
    setNewAuthor('');
  };

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueBookId || !borrower.trim()) return;
    const due = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    issueBook(issueBookId, borrower.trim(), borrowerRole, due);
    setBorrower('');
  };

  return (
    <div className="space-y-8">
      {/* Catalogue Filter */}
      <div className="flex flex-col gap-3 border border-[#E4DFD4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 text-xs font-medium ${
                category === c ? 'bg-[#0B1F3A] text-white' : 'bg-[#FAF9F6] text-[#42526B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, author, ISBN..."
            className="w-full border border-[#CBD5E1] py-2 pl-9 pr-3 text-xs"
          />
        </div>
      </div>

      {/* Books Table */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Book Title & Author</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Shelf</th>
              <th className="px-4 py-3 text-right">Available</th>
              <th className="px-5 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {filtered.map((b) => (
              <tr key={b.id} className="hover:bg-[#FAF9F6]">
                <td className="px-5 py-3">
                  <p className="font-medium text-[#0B1F3A]">{b.title}</p>
                  <p className="text-xs text-[#64748B]">{b.author} · <span className="font-mono">{b.isbn}</span></p>
                </td>
                <td className="px-4 py-3 text-xs text-[#42526B]">{b.category}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#526071]">{b.shelfLocation}</td>
                <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                  {b.availableCopies} / {b.totalCopies}
                </td>
                <td className="px-5 py-3 text-right text-xs font-semibold">
                  <span className={b.availableCopies > 0 ? 'text-[#166534]' : 'text-[#9A3412]'}>
                    {b.availableCopies > 0 ? 'Available' : 'All Issued'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {canManage && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Issue Book */}
          <form onSubmit={handleIssue} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#8C6B21]" />
              <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Issue Book</h3>
            </div>
            <select value={issueBookId} onChange={(e) => setIssueBookId(e.target.value)} className="w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
              {books.filter((b) => b.availableCopies > 0).map((b) => (
                <option key={b.id} value={b.id}>{b.title} ({b.availableCopies} left)</option>
              ))}
            </select>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required value={borrower} onChange={(e) => setBorrower(e.target.value)} placeholder="Borrower full name" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
              <select value={borrowerRole} onChange={(e) => setBorrowerRole(e.target.value as 'Student' | 'Teacher')} className="border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
                <option>Student</option>
                <option>Teacher</option>
              </select>
            </div>
            <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">
              Issue for 14 Days
            </button>
          </form>

          {/* Add New Book */}
          <form onSubmit={handleAddBook} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-[#8C6B21]" />
              <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Add Catalogue Book</h3>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Book title" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
              <input required value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} placeholder="Author" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
              <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Category" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
              <input type="number" min={1} max={50} value={newCopies} onChange={(e) => setNewCopies(Number(e.target.value))} className="border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
            </div>
            <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">
              Add to Library
            </button>
          </form>
        </div>
      )}

      {/* Circulation Log */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-5 py-4">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Issue & Return Records</h3>
        </div>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Book</th>
              <th className="px-4 py-3">Borrower</th>
              <th className="px-4 py-3">Due Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {bookIssues.map((iss) => (
              <tr key={iss.id}>
                <td className="px-5 py-3 font-medium text-[#0B1F3A]">{iss.bookTitle}</td>
                <td className="px-4 py-3 text-xs">{iss.borrowerName} ({iss.borrowerRole})</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums">{formatDisplayDate(iss.dueDate)}</td>
                <td className="px-4 py-3 text-xs font-medium text-[#8C6B21]">{iss.status}</td>
                <td className="px-5 py-3 text-right">
                  {canManage && iss.status === 'Issued' ? (
                    <button
                      onClick={() => returnBook(iss.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Mark Returned</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#64748B]">
                      {iss.returnDate ? formatDisplayDate(iss.returnDate) : '—'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
