export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200 hover:-translate-y-0.5 hover:shadow-lg",
    secondary:
      "bg-white text-gray-900 border border-gray-200 hover:border-orange-300 hover:bg-orange-50",
    ghost: "text-gray-700 hover:text-orange-600 hover:bg-orange-50",
  };

  return (
    <button
      type={type}
      className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}