
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StoryDetail from './pages/StoryDetail';
import Admin from './pages/Admin';
import { INITIAL_STORIES } from './constants';
import { Story } from './types';

const App: React.FC = () => {
  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('storynook_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  useEffect(() => {
    localStorage.setItem('storynook_stories', JSON.stringify(stories));
  }, [stories]);

  const handleAddStory = (story: Story) => {
    setStories([story, ...stories]);
  };

  const handleUpdateStory = (updated: Story) => {
    setStories(stories.map(s => s.id === updated.id ? updated : s));
  };

  const handleDeleteStory = (id: string) => {
    if (confirm('Are you sure you want to delete this masterpiece?')) {
      setStories(stories.filter(s => s.id !== id));
    }
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home stories={stories} />} />
          <Route path="/story/:slug" element={<StoryDetail stories={stories} />} />
          <Route path="/category/:cat" element={<CategoryPage stories={stories} />} />
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/admin" element={<Admin stories={stories} onAdd={handleAddStory} onUpdate={handleUpdateStory} onDelete={handleDeleteStory} />} />
          <Route path="/about" element={<StaticPage title="Our Story" content="StoryNook was born from a simple desire: to create a space where the noise of the digital world fades away, replaced by the rhythm of beautiful prose." />} />
          <Route path="/contact" element={<StaticPage title="Contact Us" content="Have a story to share or feedback for our team? Drop us a line at hello@storynook.com" />} />
          <Route path="/privacy" element={<StaticPage title="Privacy Policy" content="Your privacy is as important as a well-guarded secret. We don't track your imagination." />} />
          <Route path="/terms" element={<StaticPage title="Terms of Service" content="By using StoryNook, you agree to be kind, curious, and respect our writers." />} />
        </Routes>
      </Layout>
    </Router>
  );
};

// Sub-pages included here for simplicity in a single file demo structure

const CategoryPage: React.FC<{ stories: Story[] }> = ({ stories }) => {
  const { useParams } = require('react-router-dom');
  const { cat } = useParams();
  const filtered = stories.filter(s => s.category === cat && !s.isDraft);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-heading font-bold">{cat} Stories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(story => (
           <article key={story.id} className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-shadow group">
            <Link to={`/story/${story.slug}`}>
              <div className="aspect-video overflow-hidden">
                <img src={story.coverImage} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-heading font-bold group-hover:text-brand-600 transition-colors">{story.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-2">{story.excerpt}</p>
              </div>
            </Link>
          </article>
        ))}
        {filtered.length === 0 && <p className="text-zinc-400 italic">More stories coming to this category soon...</p>}
      </div>
    </div>
  );
};

const CategoriesList: React.FC = () => {
  const { CATEGORIES } = require('./constants');
  return (
    <div className="space-y-8 text-center">
      <h1 className="text-4xl font-heading font-bold">Pick Your Flavor</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {CATEGORIES.map((c: any) => (
          <Link key={c.name} to={`/category/${c.name}`} className={`${c.color} p-12 rounded-[3rem] hover:scale-105 transition-transform group`}>
            <div className="text-6xl mb-4 group-hover:rotate-12 transition-transform">{c.icon}</div>
            <h2 className="text-2xl font-heading font-bold">{c.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

const StaticPage: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <div className="max-w-2xl mx-auto py-12 space-y-6">
    <h1 className="text-4xl font-heading font-bold">{title}</h1>
    <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{content}</p>
  </div>
);

export default App;
