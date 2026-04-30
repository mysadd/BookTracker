import BookItem from './BookItem';

function BookList({ books, onEdit, onDelete, onStatusChange }) {
  if (books.length === 0) {
    return (
      <p className="empty-message">
        Книги не найдены. Измените фильтр или добавьте новую книгу.
      </p>
    );
  }

  return (
    <div className="book-list">
      {/* ✅ Requirement: map() + key - рендер списка книг. */}
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}

export default BookList;
