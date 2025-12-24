
export type Category = 'Kids' | 'Horror' | 'Thriller' | 'Moral' | 'Adventure' | 'Short' | 'Long';

export interface Story {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  tags: string[];
  coverImage: string;
  readingTime: number; // minutes
  publishDate: string;
  author: string;
  authorBio?: string;
  isDraft: boolean;
  metaTitle: string;
  metaDescription: string;
}

export interface SiteSettings {
  siteName: string;
  description: string;
  logo: string;
  socials: {
    twitter: string;
    facebook: string;
  };
}
