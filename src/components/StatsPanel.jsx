const statusNames = {
  'to-read': 'В планах',
  reading: 'Читаю',
  finished: 'Прочитано',
};

function StatsPanel({ books }) {
  const stats = books.reduce(
    (result, book) => ({
      ...result,
      [book.status]: result[book.status] + 1,
    }),
    { 'to-read': 0, reading: 0, finished: 0 }
  );

  return (
    <section className="stats-panel" aria-label="Статистика библиотеки">
      {Object.entries(stats).map(([status, count]) => (
        <div className="stat-card" key={status}>
          <span>{statusNames[status]}</span>
          <strong>{count}</strong>
        </div>
      ))}
    </section>
  );
}

export default StatsPanel;
