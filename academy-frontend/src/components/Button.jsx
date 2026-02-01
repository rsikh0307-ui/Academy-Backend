export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
}) {
  const base =
    "px-4 py-2 rounded-md font-medium transition";

  const styles = {
    primary:
      "bg-orange-500 text-white hover:bg-orange-600",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger:
      "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </button>
  );
}