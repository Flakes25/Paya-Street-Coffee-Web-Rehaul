export default function FilterTabs({ options, activeId, onChange, ariaLabel }) {
  return (
    <ul className="nav nav-pills flex-nowrap overflow-auto pb-2 mb-4 justify-content-md-center" aria-label={ariaLabel}>
      {options.map((option) => (
        <li className="nav-item" key={option.id}>
          <button
            type="button"
            className={`nav-link text-nowrap ${option.id === activeId ? "active" : ""}`}
            aria-pressed={option.id === activeId}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        </li>
      ))}
    </ul>
  );
}