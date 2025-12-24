
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Story } from '../types';
import SEO from '../components/SEO';

interface StoryDetailProps {
  stories: Story[];
}

const StoryDetail: React.FC<StoryDetailProps> = ({ stories }) => {
  const { slug } = useParams<{ slug: string }>();
  const story = stories.find(s => s.slug === slug);

  if (!story) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-heading font-bold">Story Not Found</h1>
        <p className="mt-4">The tale you seek has vanished into thin air.</p>
        <Link to="/" className="mt-8 inline-block text-brand-600 font-bold">Go back home</Link>
      </div>
    );
  }

  // Generate Table of Contents from h2/h3 tags in content
  const toc = story.content.match(/## (.*)/g)?.map(t => t.replace('## ', '')) || [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": story.title,
    "image": [story.coverImage],
    "datePublished": story.publishDate,
    "author": [{
      "@type": "Person",
      "name": story.author
    }],
    "description": story.excerpt
  };

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      <SEO 
        title={story.metaTitle} 
        description={story.metaDescription} 
        image={story.coverImage}
        type="article"
        slug={story.slug}
        schema={schema}
      />

      <nav className="flex items-center gap-2 text-sm font-heading text-zinc-400 mb-4">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span>/</span>
        <Link to={`/category/${story.category}`} className="hover:text-brand-600">{story.category}</Link>
        <span>/</span>
        <span className="text-zinc-600 dark:text-zinc-200 truncate">{story.title}</span>
      </nav>

      <header className="space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
          {story.title}
        </h1>
        
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-brand-200">
               <img src={`https://ui-avatars.com/api/?name=${story.author}`} alt={story.author} />
            </div>
            <div>
              <div className="font-heading font-bold">{story.author}</div>
              <div className="text-zinc-400 text-xs">Published on {story.publishDate}</div>
            </div>
          </div>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block"></div>
          <div className="text-zinc-500 font-medium">
            ⏱️ {story.readingTime} min read
          </div>
          <div className="text-zinc-500 font-medium">
            🔖 {story.category}
          </div>
        </div>
      </header>

      <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
        <img src={story.coverImage} alt={story.title} className="w-full object-cover max-h-[500px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mt-12">
        {/* Table of Contents - Desktop Sidebar */}
        <aside className="hidden lg:block space-y-8 sticky top-24 h-fit">
          {toc.length > 0 && (
            <div className="p-6 bg-brand-100 dark:bg-zinc-900 rounded-3xl border-2 border-dashed border-brand-200 dark:border-zinc-800">
              <h4 className="font-heading font-bold mb-4 flex items-center gap-2">
                📜 Contents
              </h4>
              <ul className="space-y-3 text-sm text-ink-muted dark:text-zinc-400 font-heading">
                {toc.map((item, idx) => (
                  <li key={idx} className="hover:text-brand-600 cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl space-y-4">
            <h4 className="font-heading font-bold">Share Story</h4>
            <div className="flex gap-2">
              <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:scale-110 transition-transform">𝕏</button>
              <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:scale-110 transition-transform">f</button>
              <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:scale-110 transition-transform">🔗</button>
            </div>
          </div>
        </aside>

        {/* Story Body */}
        <div className="lg:col-span-3 prose dark:prose-invert prose-brand font-body text-lg leading-relaxed mx-auto lg:mx-0">
          <div className="bg-white dark:bg-zinc-900/50 p-8 md:p-12 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm first-letter:text-5xl first-letter:font-heading first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-brand-600">
             {story.content.split('\n\n').map((paragraph, idx) => {
               if (paragraph.startsWith('## ')) {
                 return <h2 key={idx} className="font-heading font-bold text-3xl mt-12 mb-6">{paragraph.replace('## ', '')}</h2>;
               }
               return <p key={idx} className="mb-6">{paragraph}</p>;
             })}
          </div>

          <div className="mt-12 p-8 bg-brand-50 dark:bg-zinc-900 rounded-3xl border border-brand-100 dark:border-zinc-800 flex flex-col md:flex-row gap-6 items-center md:items-start">
            <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 bg-brand-200">
              <img src={`https://ui-avatars.com/api/?name=${story.author}`} alt={story.author} />
            </div>
            <div className="text-center md:text-left space-y-2">
              <h4 className="font-heading font-bold text-xl">Written by {story.author}</h4>
              <p className="text-sm text-zinc-500 italic">"{story.authorBio}"</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                {story.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white dark:bg-zinc-800 rounded-full text-xs font-heading font-medium text-zinc-400">#{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default StoryDetail;
