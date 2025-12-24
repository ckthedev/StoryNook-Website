
import React from 'react';
import { Link } from 'react-router-dom';
import { Story } from '../types';
import { CATEGORIES } from '../constants';
import SEO from '../components/SEO';

interface HomeProps {
  stories: Story[];
}

const Home: React.FC<HomeProps> = ({ stories }) => {
  const featured = stories.filter(s => !s.isDraft).slice(0, 1)[0];
  const latest = stories.filter(s => !s.isDraft && s.id !== featured?.id);

  return (
    <div className="space-y-12">
      <SEO 
        title="Home" 
        description="Welcome to StoryNook - Discover thousands of curated short stories, kids tales, and horror mysteries in a distraction-free environment."
      />

      {/* Hero Section */}
      <section className="text-center py-12 md:py-20 space-y-6">
        <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
          Where Every Word <br /> 
          <span className="text-brand-600 italic">Paints a World</span>
        </h1>
        <p className="text-lg md:text-xl text-ink-muted dark:text-zinc-400 max-w-2xl mx-auto font-body">
          Join thousands of readers in our cozy nook. Discover hand-picked stories crafted with imagination.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/categories" className="px-8 py-3 bg-brand-400 hover:bg-brand-500 text-ink font-heading font-bold rounded-2xl transition-all shadow-lg hover:-translate-y-1">
            Browse All Stories
          </Link>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-heading font-bold">Explore by Category</h2>
          <Link to="/categories" className="text-brand-600 font-heading text-sm font-bold">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-4">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.name} 
              to={`/category/${cat.name}`}
              className={`${cat.color} p-4 rounded-3xl text-center hover:scale-105 transition-transform group`}
            >
              <div className="text-3xl mb-2 transition-transform group-hover:scale-125">{cat.icon}</div>
              <div className="font-heading font-bold text-sm">{cat.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Story */}
      {featured && (
        <section className="bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden shadow-xl border border-zinc-100 dark:border-zinc-800 group">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 overflow-hidden">
              <img 
                src={featured.coverImage} 
                alt={featured.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center space-y-4">
              <div className="flex gap-2">
                <span className="bg-brand-100 text-brand-600 px-3 py-1 rounded-full text-xs font-bold font-heading">Featured</span>
                <span className="text-zinc-400 text-xs font-heading pt-1 uppercase tracking-widest">{featured.category}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold leading-tight group-hover:text-brand-600 transition-colors">
                <Link to={`/story/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 line-clamp-3 italic">
                "{featured.excerpt}"
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden">
                  <img src={`https://ui-avatars.com/api/?name=${featured.author}`} alt={featured.author} />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm">{featured.author}</div>
                  <div className="text-zinc-400 text-xs">{featured.readingTime} min read</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Feed */}
      <section>
        <h2 className="text-2xl font-heading font-bold mb-8">Latest Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latest.map(story => (
            <article key={story.id} className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-shadow group">
              <Link to={`/story/${story.slug}`}>
                <div className="aspect-video overflow-hidden">
                  <img src={story.coverImage} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-brand-600 text-xs font-bold font-heading uppercase tracking-widest">{story.category}</span>
                  <h3 className="text-xl font-heading font-bold group-hover:text-brand-600 transition-colors leading-snug line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-2">
                    {story.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-50 dark:border-zinc-800">
                    <span className="text-xs text-zinc-400 font-medium">{story.publishDate}</span>
                    <span className="text-xs text-zinc-400 font-medium">{story.readingTime} min read</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button className="px-8 py-3 border-2 border-brand-400 text-ink font-heading font-bold rounded-2xl hover:bg-brand-400 transition-colors dark:text-zinc-100">
            Load More Stories
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
