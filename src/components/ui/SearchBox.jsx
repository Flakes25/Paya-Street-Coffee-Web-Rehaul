import { useId } from "react";

export default function SearchBox({ value, onChange, label = "Search", placeholder = "Search..." }) {
  const inputId = useId();

  return (
    <div className="mx-auto mb-4" style={{ maxWidth: "28rem" }}>
      <label htmlFor={inputId} className="visually-hidden">
        {label}
      </label>
      <input
        id={inputId}
        type="search"
        className="form-control form-control-lg rounded-pill px-4"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}