
import React, { useState } from 'react';
import { Story, Category } from '../types';
import { CATEGORIES } from '../constants';

interface AdminProps {
  stories: Story[];
  onAdd: (story: Story) => void;
  onUpdate: (story: Story) => void;
  onDelete: (id: string) => void;
}

const Admin: React.FC<AdminProps> = ({ stories, onAdd, onUpdate, onDelete }) => {
  const [editingStory, setEditingStory] = useState<Partial<Story> | null>(null);
  const [view, setView] = useState<'list' | 'edit'>('list');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStory) return;

    if (editingStory.id) {
      onUpdate(editingStory as Story);
    } else {
      const newStory: Story = {
        ...editingStory as Story,
        id: Math.random().toString(36).substr(2, 9),
        slug: editingStory.title?.toLowerCase().replace(/ /g, '-') || 'untiltled',
        publishDate: new Date().toISOString().split('T')[0],
        readingTime: Math.ceil((editingStory.content?.length || 0) / 1000),
        isDraft: false
      };
      onAdd(newStory);
    }
    setView('list');
    setEditingStory(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-bold">Writer's Desk (CMS)</h1>
        {view === 'list' ? (
          <button 
            onClick={() => { setEditingStory({}); setView('edit'); }}
            className="px-6 py-2 bg-brand-400 text-ink font-heading font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            Create New Tale
          </button>
        ) : (
          <button 
            onClick={() => setView('list')}
            className="px-6 py-2 border border-zinc-200 rounded-xl"
          >
            Back to Library
          </button>
        )}
      </div>

      {view === 'list' ? (
        <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-xs font-heading uppercase tracking-widest text-zinc-400">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {stories.map(story => (
                <tr key={story.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-heading font-bold">{story.title}</td>
                  <td className="px-6 py-4"><span className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full">{story.category}</span></td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${story.isDraft ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>
                      {story.isDraft ? 'Draft' : 'Published'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button 
                      onClick={() => { setEditingStory(story); setView('edit'); }}
                      className="text-brand-600 hover:underline text-sm font-bold"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDelete(story.id)}
                      className="text-red-500 hover:underline text-sm font-bold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <form onSubmit={handleSave} className="bg-white dark:bg-zinc-900 p-8 rounded-[2rem] shadow-xl border border-zinc-100 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg border-b pb-2 mb-4">Core Information</h3>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Story Title</label>
              <input 
                value={editingStory?.title || ''} 
                onChange={e => setEditingStory({...editingStory, title: e.target.value})}
                className="w-full p-3 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="Once upon a time..."
                required
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Category</label>
              <select 
                value={editingStory?.category || 'Kids'} 
                onChange={e => setEditingStory({...editingStory, category: e.target.value as Category})}
                className="w-full p-3 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
              >
                {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
             <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Excerpt (Search Result Snippet)</label>
              <textarea 
                value={editingStory?.excerpt || ''} 
                onChange={e => setEditingStory({...editingStory, excerpt: e.target.value})}
                className="w-full p-3 h-24 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="A short hook to grab readers..."
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Author Name</label>
              <input 
                value={editingStory?.author || ''} 
                onChange={e => setEditingStory({...editingStory, author: e.target.value})}
                className="w-full p-3 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="Your pen name"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Cover Image URL</label>
              <input 
                value={editingStory?.coverImage || ''} 
                onChange={e => setEditingStory({...editingStory, coverImage: e.target.value})}
                className="w-full p-3 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg border-b pb-2 mb-4">SEO & Content</h3>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Meta Title</label>
              <input 
                value={editingStory?.metaTitle || ''} 
                onChange={e => setEditingStory({...editingStory, metaTitle: e.target.value})}
                className="w-full p-3 rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors dark:bg-zinc-800 dark:border-zinc-700"
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold text-zinc-400 uppercase mb-1">Content (Markdown supported)</label>
              <textarea 
                value={editingStory?.content || ''} 
                onChange={e => setEditingStory({...editingStory, content: e.target.value})}
                className="w-full p-3 h-[400px] rounded-xl border-2 border-zinc-100 focus:border-brand-400 outline-none transition-colors font-mono text-sm dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="Use ## for sub-headings..."
                required
              />
            </div>
            <div className="flex justify-end gap-4 pt-4">
               <button 
                type="button" 
                onClick={() => setView('list')}
                className="px-6 py-3 border border-zinc-200 rounded-xl font-heading font-bold"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-10 py-3 bg-brand-400 hover:bg-brand-500 text-ink font-heading font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-1"
              >
                Save Story
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default Admin;
