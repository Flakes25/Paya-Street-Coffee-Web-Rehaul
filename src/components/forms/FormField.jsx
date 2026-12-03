import { useId } from "react";

export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  options,
  rows,
  placeholder,
}) {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  const inputClass = `${options ? "form-select" : "form-control"} ${error ? "is-invalid" : ""}`;
  const sharedProps = {
    id: fieldId,
    name,
    value,
    onChange,
    className: inputClass,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  let control;
  if (options) {
    control = (
      <select {...sharedProps}>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (rows) {
    control = <textarea {...sharedProps} rows={rows} placeholder={placeholder} />;
  } else {
    control = <input {...sharedProps} type={type} placeholder={placeholder} />;
  }

  return (
    <div className="mb-3">
      <label htmlFor={fieldId} className="form-label fw-semibold">
        {label}
      </label>
      {control}
      {error && (
        <div id={errorId} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
}