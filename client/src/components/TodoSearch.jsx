export default function TodoSearch({ value, onChange }) {
  return (
    <input
      className="todo-search"
      type="text"
      placeholder="Buscar todos..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
