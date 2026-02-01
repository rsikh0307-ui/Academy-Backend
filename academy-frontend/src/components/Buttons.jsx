export function PrimaryButton({
  children,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      className={`bg-[#F97316] hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      className={`border border-[#F97316] text-[#F97316] hover:bg-orange-50 px-5 py-2 rounded-lg font-semibold transition ${className}`}
    >
      {children}
    </button>
  );
}