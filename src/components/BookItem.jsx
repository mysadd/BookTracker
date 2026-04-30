const statuses = ['to-read', 'reading', 'finished'];

const statusLabels = {
  'to-read': 'Хочу прочитать',
  reading: 'Читаю',
  finished: 'Прочитано',
};

function BookItem({ book, onEdit, onDelete, onStatusChange }) {
  const handleCycleStatus = () => {
    const currentIndex = statuses.indexOf(book.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    onStatusChange(book.id, nextStatus);
  };

  return (
    <article className="book-item">
      <div className="book-info">
        <span className={`status-badge status-${book.status}`}>
          {statusLabels[book.status]}
        </span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <p className="book-meta">{book.pages} стр.</p>
      </div>

      <div className="book-actions">
        <button className="btn btn-small" type="button" onClick={handleCycleStatus}>
          Изменить статус
        </button>
        <button className="btn btn-small" type="button" onClick={() => onEdit(book)}>
          Редактировать
        </button>
        <button
          className="btn btn-danger btn-small"
          type="button"
          onClick={() => onDelete(book.id)}
        >
          Удалить
        </button>
      </div>
    </article>
  );
}

export default BookItem;
