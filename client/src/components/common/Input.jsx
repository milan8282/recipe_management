export default function Input({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-semibold text-gray-800">
          {label}
        </label>
      )}

      <input
        className={`w-full rounded-2xl border border-gray-200 bg-white px-5 py-3 text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 ${className}`}
        {...props}
      />

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}