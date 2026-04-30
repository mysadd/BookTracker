import { useEffect, useState } from 'react';

const API_URL =
  'https://openlibrary.org/search.json?q=subject:fiction&limit=8&fields=key,title,author_name,number_of_pages_median,first_publish_year';

function ApiBooks({ onAddBook }) {
  const [apiBooks, setApiBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // ✅ Requirement: API + useEffect - загрузка книг из Open Library.
  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        setIsLoading(true);
        setError('');

        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Не удалось получить данные API.');
        }

        const data = await response.json();
        const preparedBooks = data.docs.map((book) => ({
          id: book.key,
          title: book.title,
          author: book.author_name?.[0] || 'Автор неизвестен',
          pages: book.number_of_pages_median || 200,
          year: book.first_publish_year || 'год неизвестен',
        }));

        setApiBooks(preparedBooks);
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError('API временно недоступен. Попробуйте обновить страницу.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadBooks();

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <p className="empty-message">Загрузка рекомендаций...</p>;
  }

  if (error) {
    return <p className="empty-message">{error}</p>;
  }

  return (
    <section className="api-section">
      <div className="section-heading">
        <div>
          <h2>Рекомендации из Open Library API</h2>
          <p>
            Данные загружаются через fetch и отображаются отдельной страницей.
          </p>
        </div>
      </div>

      <div className="api-grid">
        {apiBooks.map((book) => (
          <article className="api-card" key={book.id}>
            <span className="book-meta">{book.year}</span>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.pages} стр.</p>
            <button
              className="btn btn-primary btn-small"
              type="button"
              onClick={() => onAddBook(book)}
            >
              Добавить в библиотеку
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ApiBooks;
