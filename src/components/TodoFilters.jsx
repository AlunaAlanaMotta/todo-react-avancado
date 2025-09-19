export function TodoFilters({ filter, setFilter }) {
  const filters = [
    { key: "all", label: "Todas" },
    { key: "completed", label: "Concluídas" },
    { key: "pending", label: "Pendentes" },
  ];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => setFilter(f.key)}
          className={filter === f.key ? "active" : ""}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
