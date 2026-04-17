export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  synopsis: string;
  fullSynopsis: string;
  coverImage: string;
  pricePaperback: number;
  priceEbook: number;
  rating: number;
  genre: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  releaseDate?: string;
  goodreadsLink: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  link?: string;
  isFree?: boolean;
}
