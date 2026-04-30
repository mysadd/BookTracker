import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import BookForm from './components/BookForm';
import FilterBar from './components/FilterBar';
import BookList from './components/BookList';
import ApiBooks from './components/ApiBooks';
import StatsPanel from './components/StatsPanel';

const STORAGE_KEY = 'book-tracker-books';

const initialBooks = [
  {
    id: '1',
    title: 'Чистый код',
    author: 'Роберт Мартин',
    pages: 464,
    status: 'reading',
    createdAt: '2026-04-01T10:00:00.000Z',
  },
  {
    id: '2',
    title: '1984',
    author: 'Джордж Оруэлл',
    pages: 328,
    status: 'finished',
    createdAt: '2026-04-05T12:00:00.000Z',
  },
];

function getSavedBooks() {
  const savedBooks = localStorage.getItem(STORAGE_KEY);
  return savedBooks ? JSON.parse(savedBooks) : initialBooks;
}

function App() {
  // ✅ Requirement: useState - хранение общего состояния приложения.
  const [books, setBooks] = useState(getSavedBooks);
  const [editingBook, setEditingBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  // ✅ Requirement: useEffect - синхронизация списка книг с LocalStorage.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery);
      const matchesStatus =
        statusFilter === 'all' || book.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [books, searchQuery, statusFilter]);

  const handleSubmitBook = (bookData) => {
    if (editingBook) {
      setBooks((currentBooks) =>
        currentBooks.map((book) =>
          book.id === editingBook.id ? { ...book, ...bookData } : book
        )
      );
      setEditingBook(null);
      return;
    }

    const newBook = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      ...bookData,
      createdAt: new Date().toISOString(),
    };

    setBooks((currentBooks) => [newBook, ...currentBooks]);
  };

  const handleDeleteBook = (id) => {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id));

    if (editingBook?.id === id) {
      setEditingBook(null);
    }
  };

  const handleStatusChange = (id, nextStatus) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, status: nextStatus } : book
      )
    );
  };

  const handleAddApiBook = (apiBook) => {
    setBooks((currentBooks) => [
      {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        title: apiBook.title,
        author: apiBook.author,
        pages: apiBook.pages,
        status: 'to-read',
        createdAt: new Date().toISOString(),
      },
      ...currentBooks,
    ]);
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  return (
    <div className={isDarkTheme ? 'app dark-theme' : 'app'}>
      <Header
        title="Book Tracker"
        subtitle="Трекер прочитанных книг, планов и рекомендаций"
      />

      <nav className="navigation">
        <Link to="/">Моя библиотека</Link>
        <Link to="/discover">Найти книги</Link>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => setIsDarkTheme((current) => !current)}
        >
          {isDarkTheme ? 'Светлая тема' : 'Темная тема'}
        </button>
      </nav>

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <StatsPanel books={books} />
                <BookForm
                  key={editingBook?.id || 'new-book'}
                  editingBook={editingBook}
                  onSubmitBook={handleSubmitBook}
                  onCancelEdit={handleCancelEdit}
                />
                <FilterBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                />
                <BookList
                  books={filteredBooks}
                  onEdit={setEditingBook}
                  onDelete={handleDeleteBook}
                  onStatusChange={handleStatusChange}
                />
              </>
            }
          />
          <Route
            path="/discover"
            element={<ApiBooks onAddBook={handleAddApiBook} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
