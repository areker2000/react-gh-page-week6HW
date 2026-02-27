const Input = ({
  register,
  errors,
  labelText,
  id,
  name,
  type,
  placeholder,
  rules,
}) => {
  return (
    <>
      <div className="mb-3">
        <label htmlFor={id} className="form-label">
          {labelText}
        </label>
        <input
          id={id}
          name={name}
          type={type}
          className={`form-control ${errors[id] && 'is-invalid'}`}
          placeholder={placeholder}
          {...register(id, rules)}
        />
        <div className="invalid-feedback">{errors[id]?.message}</div>
      </div>
    </>
  );
};

export default Input;
