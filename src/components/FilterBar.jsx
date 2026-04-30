function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}) {
  return (
    <section className="filter-bar" aria-label="Фильтры списка книг">
      <div className="filter-group">
        <label htmlFor="search">Поиск</label>
        <input
          id="search"
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Название или автор"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Статус</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) => onStatusFilterChange(event.target.value)}
        >
          <option value="all">Все</option>
          <option value="to-read">Хочу прочитать</option>
          <option value="reading">Читаю</option>
          <option value="finished">Прочитано</option>
        </select>
      </div>
    </section>
  );
}

export default FilterBar;
