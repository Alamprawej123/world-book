import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { books, categories } from '../data/mockData';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';

export default function Category() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage] = useState(12);
  
  const category = categories.find(c => c.id === categoryId);
  const categoryBooks = books.filter(book => book.category === categoryId);
  
  const totalPages = Math.ceil(categoryBooks.length / booksPerPage);
  const currentBooks = categoryBooks.slice(
    (currentPage - 1) * booksPerPage,
    currentPage * booksPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Category not found</h1>
        <p className="text-gray-700 mt-4">The category you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category.name} Books</h1>
        <p className="text-gray-600">{categoryBooks.length} books found</p>
      </div>

      {categoryBooks.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No books found in this category.</p>
        </div>
      )}
    </div>
  );
}