
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-brand-50/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-brand-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-400 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-sm">
              <span className="text-2xl">📖</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">StoryNook</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-heading text-sm font-medium">
            <Link to="/" className={`hover:text-brand-600 transition-colors ${location.pathname === '/' ? 'text-brand-600' : ''}`}>Home</Link>
            <Link to="/categories" className="hover:text-brand-600 transition-colors">Categories</Link>
            <Link to="/about" className="hover:text-brand-600 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-brand-600 transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
             <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-brand-200 dark:hover:bg-zinc-800 transition-colors text-xl"
              aria-label="Toggle Theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link to="/admin" className="hidden sm:block px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full text-sm font-heading font-medium hover:scale-105 transition-transform shadow-md">
              Writer's Desk
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {children}
      </main>

      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📖</span>
                <span className="font-heading font-bold text-xl tracking-tight">StoryNook</span>
              </div>
              <p className="text-ink-muted dark:text-zinc-400 max-w-md">
                Creating a safe and cozy space for story lovers of all ages. From chilling horrors to heartwarming tales for kids.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-4">Explore</h4>
              <ul className="space-y-2 text-ink-muted dark:text-zinc-400 text-sm">
                <li><Link to="/category/Kids" className="hover:text-brand-600">Kids Stories</Link></li>
                <li><Link to="/category/Horror" className="hover:text-brand-600">Horror Tales</Link></li>
                <li><Link to="/category/Moral" className="hover:text-brand-600">Moral Stories</Link></li>
                <li><Link to="/category/Adventure" className="hover:text-brand-600">Adventures</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-ink-muted dark:text-zinc-400 text-sm">
                <li><Link to="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-brand-600">Terms of Use</Link></li>
                <li><Link to="/contact" className="hover:text-brand-600">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-center text-xs text-ink-muted dark:text-zinc-500">
            &copy; {new Date().getFullYear()} StoryNook. Made with love for readers everywhere.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
