import { useState } from 'react';

const emptyForm = {
  title: '',
  author: '',
  pages: '',
  status: 'to-read',
};

function BookForm({ editingBook, onSubmitBook, onCancelEdit }) {
  // ✅ Requirement: useState - управляемая форма.
  const [formData, setFormData] = useState(() =>
    editingBook
      ? {
          title: editingBook.title,
          author: editingBook.author,
          pages: editingBook.pages.toString(),
          status: editingBook.status,
        }
      : emptyForm
  );
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();
    const author = formData.author.trim();
    const pages = Number(formData.pages);

    if (!title || !author) {
      setError('Введите название и автора книги.');
      return;
    }

    if (!Number.isInteger(pages) || pages <= 0) {
      setError('Количество страниц должно быть положительным числом.');
      return;
    }

    onSubmitBook({
      title,
      author,
      pages,
      status: formData.status,
    });

    setFormData(emptyForm);
    setError('');
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <h2>{editingBook ? 'Редактировать книгу' : 'Добавить книгу'}</h2>
        {editingBook && (
          <button
            className="btn btn-ghost"
            type="button"
            onClick={onCancelEdit}
          >
            Отмена
          </button>
        )}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Название</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Например: Мастер и Маргарита"
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Автор</label>
          <input
            id="author"
            name="author"
            type="text"
            value={formData.author}
            onChange={handleChange}
            placeholder="Например: Михаил Булгаков"
          />
        </div>

        <div className="form-group">
          <label htmlFor="pages">Страницы</label>
          <input
            id="pages"
            name="pages"
            type="number"
            min="1"
            value={formData.pages}
            onChange={handleChange}
            placeholder="320"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Статус</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="to-read">Хочу прочитать</option>
            <option value="reading">Читаю</option>
            <option value="finished">Прочитано</option>
          </select>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button className="btn btn-primary" type="submit">
        {editingBook ? 'Сохранить' : 'Добавить'}
      </button>
    </form>
  );
}

export default BookForm;
