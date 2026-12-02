// The label, input and error message used by every form.
// ...inputProps passes the remaining props (type, value, onChange) to the input.
export default function FormField({ label, name, error, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      />
      {error && <p id={`${name}-error`} className="error">{error}</p>}
    </div>
  )
}
