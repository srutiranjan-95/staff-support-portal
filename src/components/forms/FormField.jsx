/**
 * Renders one form field (text, select, or textarea) from a field-config object.
 * Fully controlled: value + onChange are owned by the parent form.
 */
export default function FormField({ field, value, error, onChange }) {
  const { id, label, type, placeholder, required, options } = field;

  const handleChange = (e) => onChange(id, e.target.value);

  return (
    <div className={`field ${error ? "invalid" : ""}`}>
      <label htmlFor={id}>
        {label} {required ? <span className="req">*</span> : <span className="opt">(optional)</span>}
      </label>

      {type === "text" && (
        <input
          type="text"
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
      )}

      {type === "textarea" && (
        <textarea id={id} placeholder={placeholder} value={value} onChange={handleChange} />
      )}

      {type === "select" && (
        <select id={id} value={value} onChange={handleChange}>
          <option value="" disabled>
            Select department
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )}

      {error && <div className="field-error">This field is required.</div>}
    </div>
  );
}
