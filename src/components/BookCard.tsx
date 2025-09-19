import type { Book } from '../types/Book';
import Rating from './Rating';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex flex-col h-full">
        <img 
          src={book.image} 
          alt={book.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{book.title}</h3>
          <p className="text-gray-600 mb-2">{book.author}</p>
          <div className="mt-auto">
            <div className="flex items-center mb-2">
              <Rating rating={book.rating} />
              <span className="text-gray-600 text-sm ml-2">({book.reviewCount})</span>
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="text-blue-600 font-bold">${book.price.toFixed(2)}</span>
              <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}