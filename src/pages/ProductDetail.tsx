import { useParams } from 'react-router-dom';
import { books } from '../data/mockData';
import Rating from '../components/Rating';
import BookCard from '../components/BookCard';

export default function ProductDetail() {
  const { bookId } = useParams<{ bookId: string }>();
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Book not found</h1>
        <p className="text-gray-700 mt-4">The book you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Book Image */}
        <div className="flex justify-center">
          <img 
            src={book.image} 
            alt={book.title}
            className="w-full max-w-md rounded-lg shadow-md"
          />
        </div>

        {/* Book Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
          <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
          
          <div className="flex items-center mb-4">
            <Rating rating={book.rating} size="lg" />
            <span className="text-gray-600 ml-2">({book.reviewCount} reviews)</span>
          </div>

          <p className="text-2xl font-bold text-blue-600 mb-6">${book.price.toFixed(2)}</p>

          <p className="text-gray-700 mb-6">{book.description}</p>

          <div className="flex space-x-4 mb-8">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex-1">
              Add to Cart
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex-1">
              Add to Wishlist
            </button>
          </div>

          {/* Book Details */}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-semibold mb-4">Product Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Publisher</p>
                <p className="font-medium">{book.details.publisher}</p>
              </div>
              <div>
                <p className="text-gray-600">Language</p>
                <p className="font-medium">{book.details.language}</p>
              </div>
              <div>
                <p className="text-gray-600">Paperback</p>
                <p className="font-medium">{book.details.paperback} pages</p>
              </div>
              <div>
                <p className="text-gray-600">ISBN</p>
                <p className="font-medium">{book.details.isbn}</p>
              </div>
              <div>
                <p className="text-gray-600">Dimensions</p>
                <p className="font-medium">{book.details.dimensions}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-6">
          {book.reviews.map(review => (
            <div key={review.id} className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Rating rating={review.rating} />
                <span className="font-semibold ml-3">{review.userName}</span>
                <span className="text-gray-500 text-sm ml-auto">{review.date}</span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section>
        <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {book.recommendations.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}