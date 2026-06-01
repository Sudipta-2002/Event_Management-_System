function Field({ label, value = '', onChange, type = 'text', required = false, ...props }) {
  const inputProps = onChange
    ? { value, onChange: (event) => onChange(event.target.value) }
    : { defaultValue: value }

  return (
    <label className="field">
      <span>{label}</span>
      <input {...inputProps} {...props} type={type} required={required} />
    </label>
  )
}

export default Field
