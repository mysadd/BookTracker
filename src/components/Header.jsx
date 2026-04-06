// ✅ Requirement: Компоненты - разделение интерфейса на несколько компонентов
function Header({ title, subtitle }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      {subtitle && <p className="header-subtitle">{subtitle}</p>}
    </header>
  );
}

export default Header;
