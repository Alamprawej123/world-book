import type { Book, Category } from '../types/Book.ts';
export const categories: Category[] = [
  { id: 'fiction', name: 'Fiction', count: 125 },
  { id: 'non-fiction', name: 'Non-Fiction', count: 87 },
  { id: 'science-fiction', name: 'Science Fiction', count: 64 },
  { id: 'biography', name: 'Biography', count: 42 },
  { id: 'children', name: "Children's Books", count: 78 },
  { id: 'history', name: 'History', count: 53 },
];
export const books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 12.99,
    category: 'fiction',
    image: 'https://via.placeholder.com/200x300?text=Great+Gatsby',
    rating: 4.5,
    reviewCount: 120,
    description: 'A classic novel of the Jazz Age, depicting the decadence and excess of the 1920s.',
    details: {
      publisher: 'Scribner',
      language: 'English',
      paperback: 180,
      isbn: '978-0-7432-7356-5',
      dimensions: '5.5 x 0.5 x 8.25 inches'
    },
    reviews: [
      {
        id: '1',
        userName: 'BookLover42',
        rating: 5,
        comment: 'One of the greatest American novels ever written.',
        date: '2023-05-15'
      },
      {
        id: '2',
        userName: 'LiteraryExplorer',
        rating: 4,
        comment: 'Beautiful prose but the characters are unlikable.',
        date: '2023-04-22'
      }
    ],
    recommendations: []
  },
  // More books would be added here...
];

// Populate recommendations (in a real app, this would be based on some logic)
books.forEach(book => {
  book.recommendations = books
    .filter(b => b.id !== book.id && b.category === book.category)
    .slice(0, 4);
});