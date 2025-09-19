import { useState } from 'react';
import { books, categories } from '../data/mockData';
import BookCard from '../components/BookCard';
//import CategorySection from '../components/CategorySection';

export default function Home() {
  const [featuredBooks] = useState(books.slice(0, 8));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="bg-blue-50 rounded-lg p-8 mb-12 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">Welcome to World of Books</h1>
        <p className="text-xl text-gray-700 mb-6">Discover your next favorite book from our extensive collection</p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
          Explore Books
        </button>
      </section>

      {/* Featured Books */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Featured Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(category => (
            <a
              key={category.id}
              href={`/category/${category.id}`}
              className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <h3 className="font-semibold mb-2">{category.name}</h3>
              <p className="text-gray-600 text-sm">{category.count} books</p>
            </a>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Special Offers</h2>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Summer Reading Sale</h3>
          <p className="text-gray-700 mb-4">Get up to 30% off on selected fiction books. Offer valid until August 31st.</p>
          <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
            View Offers
          </button>
        </div>
      </section>
    </div>
  );
}