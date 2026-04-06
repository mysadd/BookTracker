// ✅ Requirement: Props - передача данных и обработчиков
// ✅ Requirement: Events - onClick
// ✅ Requirement: Условный рендеринг - отображение по условию
function BookItem({ book, onStatusChange, onDelete }) {
  const statusLabels = {
    'to-read': '🟡 To-Read',
    'reading': '🔵 Reading',
    'finished': '🟢 Finished'
  };

  const statuses = ['to-read', 'reading', 'finished'];

  const handleCycleStatus = () => {
    const currentIndex = statuses.indexOf(book.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    onStatusChange(book.id, statuses[nextIndex]);
  };

  return (
    <div className="book-item">
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
      </div>
      <div className="book-actions">
        <span className={`status-badge status-${book.status}`}>
          {statusLabels[book.status]}
        </span>
        <button className="btn btn-small" onClick={handleCycleStatus}>
          Сменить статус
        </button>
        <button className="btn btn-danger btn-small" onClick={() => onDelete(book.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}

export default BookItem;
