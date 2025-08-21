export default function AuthInput({ type = "text", placeholder, value, onChange, required = true }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500"
    />
  );
}
