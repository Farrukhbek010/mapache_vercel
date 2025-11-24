import { Post } from '../types';

const STORAGE_KEY = 'mapache_posts';

const authors = [
  { name: 'Elena Fisher', avatar: 'https://picsum.photos/seed/elena/100/100' },
  { name: 'Nathan Drake', avatar: 'https://picsum.photos/seed/nathan/100/100' },
  { name: 'Lara Croft', avatar: 'https://picsum.photos/seed/lara/100/100' },
];

const tags = [
  { name: 'Technology', slug: 'technology' },
  { name: 'Travel', slug: 'travel' },
  { name: 'Design', slug: 'design' },
  { name: 'Lifestyle', slug: 'lifestyle' },
  { name: 'Photography', slug: 'photography' },
];

const generatePosts = (count: number): Post[] => {
  return Array.from({ length: count }).map((_, index) => {
    const id = (index + 1).toString();
    const author = authors[index % authors.length];
    const primaryTag = tags[index % tags.length];
    
    return {
      id,
      title: `The Art of Modern ${primaryTag.name}: Perspective ${id}`,
      slug: `art-of-modern-${primaryTag.slug}-${id}`,
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        <h2>The Intersection of ${primaryTag.name} and Life</h2>
        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
        <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
      `,
      feature_image: `https://picsum.photos/seed/${id}/800/600`,
      published_at: new Date(Date.now() - index * 86400000).toISOString(),
      reading_time: Math.floor(Math.random() * 10) + 2,
      author,
      tags: [primaryTag, tags[(index + 1) % tags.length]],
      primary_tag: primaryTag,
    };
  });
};

// Initialize or retrieve posts
export const getPosts = (): Post[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsedData = JSON.parse(stored);
      // Validate and migrate data to ensure 'content' field exists
      // This prevents crashes when clicking on older posts that might not have the content field
      return parsedData.map((post: any) => ({
        ...post,
        content: post.content || post.excerpt || '<p>No content available for this post.</p>',
        feature_image: post.feature_image || `https://picsum.photos/seed/${post.id || 'default'}/800/600`,
        author: post.author || authors[0],
        tags: post.tags || [tags[0]]
      }));
    }
  } catch (e) {
    console.error("Failed to load posts", e);
    // If data is corrupted, clear it to avoid persistent errors
    localStorage.removeItem(STORAGE_KEY);
  }
  
  // Return default generated posts if nothing in storage
  const defaults = generatePosts(20);
  return defaults;
};

export const createPost = (postData: Partial<Post>): Post[] => {
  const currentPosts = getPosts();
  
  const newPost: Post = {
    id: Date.now().toString(),
    title: postData.title || 'Untitled',
    slug: (postData.title || 'untitled').toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
    excerpt: postData.content ? postData.content.substring(0, 150).replace(/<[^>]*>/g, '') + '...' : '',
    content: postData.content || '',
    feature_image: postData.feature_image || `https://picsum.photos/seed/${Date.now()}/800/600`,
    published_at: new Date().toISOString(),
    reading_time: Math.ceil((postData.content?.length || 0) / 1000) || 1,
    author: authors[0], // Default to first author for now
    tags: [tags[0]],
    primary_tag: tags[0],
    ...postData
  } as Post;

  const updatedPosts = [newPost, ...currentPosts];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
  return updatedPosts;
};

export const posts: Post[] = getPosts();