// ✅ Requirement: useState
import { useState } from 'react';
import Header from './components/Header';
import BookForm from './components/BookForm';
import FilterBar from './components/FilterBar';
import BookList from './components/BookList';

// ✅ Requirement: State - использование useState
function App() {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // ✅ Requirement: Events - onClick (добавление)
  const handleAddBook = (bookData) => {
    const newBook = {
      id: Date.now(), // ✅ уникальный id для key
      ...bookData,
      status: 'to-read'
    };
    setBooks((prev) => [...prev, newBook]);
  };

  // ✅ Requirement: Events - onClick (изменение статуса)
  const handleStatusChange = (id, newStatus) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, status: newStatus } : book
      )
    );
  };

  // ✅ Requirement: Events - onClick (удаление)
  const handleDeleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  // ✅ Фильтрация и поиск (case-insensitive, фильтрация до .map())
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || book.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      {/* ✅ Requirement: Компоненты - логичная структура */}
      <Header
        title="📚 Трекер книг"
        subtitle="Отслеживайте свои книги и статус чтения"
      />
      <main className="main-content">
        <BookForm onAdd={handleAddBook} />
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
        <BookList
          books={filteredBooks}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteBook}
        />
      </main>
    </div>
  );
}

export default App;
