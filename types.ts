// TypeScript type definitions for Cosmic content

// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Category object type
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name: string;
    description?: string;
  };
}

// Fact object type
export interface Fact extends CosmicObject {
  type: 'facts';
  metadata: {
    headline: string;
    short_description?: string;
    detailed_information?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    category?: Category;
    statistic_value?: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guard for Fact objects
export function isFact(obj: CosmicObject): obj is Fact {
  return obj.type === 'facts';
}

// Type guard for Category objects
export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}