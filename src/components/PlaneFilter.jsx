export default function PlaneFilter({ activeFilter, onFilterChange }) {
  const filters = [
    { id: 'wszystkie', label: 'Wszystkie konstrukcje' },
    { id: 'naddzwiekowy', label: 'Naddźwiękowe (Concorde)' },
    { id: 'szerokokadlubowy', label: 'Szerokokadłubowe (DC-10)' },
  ];

  return (
    <div id="konstrukcje" className="filter-bar">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}