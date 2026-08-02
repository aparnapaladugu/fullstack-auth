function Input({ label, type, name, value, onChange, error, placeholder }) {
  return (
    <div className="mb-1">
      <label className="block mb-2 font-medium">{label}</label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border rounded p-2 outline-none
        ${error ? "border-red-500" : "border-gray-300"}`}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default Input;
