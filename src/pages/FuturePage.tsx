import React, { useMemo, useState } from 'react';
import { Check, Info, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { PlaceholderTag } from '../components/PlaceholderTag';
import type { BucketListItem } from '../types/universe';

const CATEGORIES: BucketListItem['category'][] = [
  'Adventure',
  'Travel',
  'Food',
  'Cozy',
  'Milestone',
];

export const FuturePage: React.FC = () => {
  const {
    mergedBucketList,
    toggleBucketItem,
    addCustomBucketItem,
    editCustomBucketItem,
    deleteCustomBucketItem,
  } = useUniverse();

  const [filter, setFilter] = useState<'all' | 'incomplete' | 'completed'>('all');
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<BucketListItem['category']>('Adventure');
  const [noteInput, setNoteInput] = useState('');
  const [formError, setFormError] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<BucketListItem['category']>('Cozy');
  const [editNote, setEditNote] = useState('');
  const [editError, setEditError] = useState('');

  const completedCount = useMemo(
    () => mergedBucketList.filter((item) => item.completed).length,
    [mergedBucketList],
  );

  const visibleItems = useMemo(() => {
    if (filter === 'completed') return mergedBucketList.filter((item) => item.completed);
    if (filter === 'incomplete') return mergedBucketList.filter((item) => !item.completed);
    return mergedBucketList;
  }, [filter, mergedBucketList]);

  const handleAddItem = (event: React.FormEvent) => {
    event.preventDefault();
    if (!titleInput.trim()) {
      setFormError('Please enter a dream or plan title before adding.');
      return;
    }
    const added = addCustomBucketItem(titleInput, categoryInput, noteInput);
    if (!added) {
      setFormError('Please enter valid text for your bucket-list dream.');
      return;
    }
    setTitleInput('');
    setNoteInput('');
    setFormError('');
  };

  const startEditing = (item: BucketListItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditNote(item.note);
    setEditError('');
  };

  const saveEditing = (itemId: string) => {
    if (!editTitle.trim()) {
      setEditError('Title cannot be empty.');
      return;
    }
    const updated = editCustomBucketItem(itemId, {
      title: editTitle,
      category: editCategory,
      note: editNote,
    });
    if (!updated) {
      setEditError('Please enter valid text.');
      return;
    }
    setEditingId(null);
    setEditError('');
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Shared Wish List
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              Our Future Together
            </h1>
            <p className="mt-1.5 text-sm text-[#C4A7E7]">
              Check off dreams as they happen or add brand-new wishes of your own.{' '}
              <strong className="text-[#FFF5E9]">
                {completedCount} of {mergedBucketList.length} completed.
              </strong>
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter bucket list"
            className="inline-flex rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/80 p-1"
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'incomplete', label: 'To Dream' },
              { id: 'completed', label: 'Completed' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                aria-pressed={filter === tab.id}
                className={`min-h-10 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                    : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#C4A7E7]/20 bg-[#0B1026]/60 px-4 py-3 text-xs text-[#C4A7E7]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8A47F]" aria-hidden="true" />
          <p>
            Additions, edits, and checkmarks are saved locally in this browser (<code className="text-[#FFF5E9]">LocalStorage</code>) and are not synchronized across separate devices.
          </p>
        </div>
      </section>

      {/* Add New Dream Form */}
      <section aria-label="Add new future dream" className="glass-panel rounded-3xl p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">Add a New Dream</h2>
        <form onSubmit={handleAddItem} className="mt-4 grid gap-3 sm:grid-cols-12" noValidate>
          <div className="sm:col-span-6">
            <label htmlFor="bucket-title-input" className="mb-1 block text-xs font-medium text-[#C4A7E7]">
              Dream or Plan
            </label>
            <input
              id="bucket-title-input"
              type="text"
              maxLength={100}
              value={titleInput}
              onChange={(e) => {
                setTitleInput(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="e.g., Catch late-night gelato by the water"
              className="min-h-11 w-full rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]/80 px-4 py-2 text-sm text-[#FFF5E9] placeholder:text-[#C4A7E7]/50"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="bucket-category-select" className="mb-1 block text-xs font-medium text-[#C4A7E7]">
              Category
            </label>
            <select
              id="bucket-category-select"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value as BucketListItem['category'])}
              className="min-h-11 w-full rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]/80 px-3 py-2 text-sm text-[#FFF5E9]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3 sm:self-end">
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-5 py-2 text-sm font-semibold text-[#0B1026] transition hover:brightness-105"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Dream</span>
            </button>
          </div>

          <div className="sm:col-span-12">
            <label htmlFor="bucket-note-input" className="mb-1 block text-xs font-medium text-[#C4A7E7]">
              Optional Little Detail
            </label>
            <input
              id="bucket-note-input"
              type="text"
              maxLength={220}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Any tiny note to go with it..."
              className="min-h-11 w-full rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]/80 px-4 py-2 text-sm text-[#FFF5E9] placeholder:text-[#C4A7E7]/50"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-[#F4A7BB] sm:col-span-12">
              {formError}
            </p>
          )}
        </form>
      </section>

      {/* Bucket List Items */}
      <section aria-label="Future bucket list items" className="space-y-3">
        {visibleItems.length === 0 ? (
          <div className="glass-panel rounded-3xl p-6 text-center text-sm text-[#C4A7E7]">
            No items match this filter yet.
          </div>
        ) : (
          visibleItems.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                data-testid={`bucket-item-${item.id}`}
                className={`glass-panel rounded-3xl p-4 transition sm:p-5 ${
                  item.completed ? 'border-[#F4A7BB]/40 bg-[#17102F]/65' : ''
                }`}
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        aria-label="Edit dream title"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="min-h-11 rounded-xl border border-[#C4A7E7]/30 bg-[#0B1026] px-3 text-sm text-[#FFF5E9] sm:col-span-2"
                      />
                      <select
                        aria-label="Edit dream category"
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(e.target.value as BucketListItem['category'])
                        }
                        className="min-h-11 rounded-xl border border-[#C4A7E7]/30 bg-[#0B1026] px-3 text-sm text-[#FFF5E9]"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      aria-label="Edit dream note"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      placeholder="Optional note"
                      className="min-h-11 w-full rounded-xl border border-[#C4A7E7]/30 bg-[#0B1026] px-3 text-sm text-[#FFF5E9]"
                    />
                    {editError && <p className="text-xs text-[#F4A7BB]">{editError}</p>}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => saveEditing(item.id)}
                        className="inline-flex min-h-10 items-center gap-1 rounded-full bg-[#F4A7BB] px-4 py-1.5 text-xs font-semibold text-[#0B1026]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[#C4A7E7]/30 px-4 py-1.5 text-xs text-[#C4A7E7]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleBucketItem(item.id)}
                        aria-pressed={item.completed}
                        aria-label={`Mark "${item.title}" as ${
                          item.completed ? 'incomplete' : 'completed'
                        }`}
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                          item.completed
                            ? 'border-[#F4A7BB] bg-[#F4A7BB] text-[#0B1026]'
                            : 'border-[#C4A7E7]/45 bg-[#0B1026]/80 text-transparent hover:border-[#F4A7BB]'
                        }`}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#301B49] px-2.5 py-0.5 text-[11px] font-medium text-[#D8A47F]">
                            {item.category}
                          </span>
                          {item.isCustom ? (
                            <span className="rounded-full border border-[#F4A7BB]/35 bg-[#F4A7BB]/10 px-2.5 py-0.5 text-[11px] text-[#F4A7BB]">
                              Added by you
                            </span>
                          ) : (
                            <PlaceholderTag show={item.isPlaceholder} label="Template dream" />
                          )}
                        </div>

                        <p
                          className={`mt-1.5 text-base font-medium ${
                            item.completed ? 'text-[#C4A7E7] line-through' : 'text-[#FFF5E9]'
                          }`}
                        >
                          {item.title}
                        </p>
                        {item.note && (
                          <p className="mt-1 text-xs leading-relaxed text-[#C4A7E7]">{item.note}</p>
                        )}
                      </div>
                    </div>

                    {item.isCustom && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditing(item)}
                          aria-label={`Edit "${item.title}"`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/70 text-[#C4A7E7] hover:border-[#F4A7BB]/50 hover:text-[#FFF5E9]"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCustomBucketItem(item.id)}
                          aria-label={`Delete "${item.title}"`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/70 text-[#F4A7BB] hover:border-[#F4A7BB]/60 hover:bg-[#F4A7BB]/15"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};
