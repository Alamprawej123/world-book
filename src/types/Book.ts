export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  details: {
    publisher: string;
    language: string;
    paperback: number;
    isbn: string;
    dimensions: string;
  };
  reviews: Review[];
  recommendations: Book[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}