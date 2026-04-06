import BookItem from './BookItem';

// ✅ Requirement: Работа со списками - map()
// ✅ Requirement: Атрибут key - уникальный key
// ✅ Requirement: Условный рендеринг - отображение по условию
function BookList({ books, onStatusChange, onDelete }) {
  // ✅ Условный рендеринг
  if (books.length === 0) {
    return <p className="empty-message">Нет книг. Добавьте первую!</p>;
  }

  return (
    <div className="book-list">
      {/* ✅ map() и key */}
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BookList;
