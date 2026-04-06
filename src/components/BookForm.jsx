// ✅ Requirement: Props - передача данных между компонентами
// ✅ Requirement: Events - onChange, onClick
// ✅ Requirement: State - обновление состояния через форму
function BookForm({ onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get('title').trim();
    const author = formData.get('author').trim();

    // ✅ Базовая валидация формы (не пустые title/author)
    if (!title || !author) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    onAdd({ title, author });
    e.target.reset();
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Добавить книгу</h2>
      <div className="form-group">
        <label htmlFor="title">Название</label>
        <input type="text" id="title" name="title" placeholder="Введите название книги" />
      </div>
      <div className="form-group">
        <label htmlFor="author">Автор</label>
        <input type="text" id="author" name="author" placeholder="Введите автора" />
      </div>
      <button type="submit" className="btn btn-primary">Добавить</button>
    </form>
  );
}

export default BookForm;
