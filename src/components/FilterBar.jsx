// ✅ Requirement: Events - onChange
// ✅ Requirement: Props - передача данных для фильтрации
function FilterBar({ searchQuery, onSearchChange, statusFilter, onStatusFilterChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="search">Поиск</label>
        <input
          type="text"
          id="search"
          placeholder="Поиск по названию или автору..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="filter-group">
        <label htmlFor="status-filter">Фильтр по статусу</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          <option value="all">Все</option>
          <option value="to-read">🟡 To-Read</option>
          <option value="reading">🔵 Reading</option>
          <option value="finished">🟢 Finished</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
