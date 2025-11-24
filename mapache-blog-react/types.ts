export interface Author {
  name: string;
  avatar: string;
}

export interface Tag {
  name: string;
  slug: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // Added content field
  feature_image: string;
  published_at: string;
  reading_time: number; // in minutes
  author: Author;
  tags: Tag[];
  primary_tag?: Tag;
}