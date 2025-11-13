
export function Button({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-2 rounded-md transition font-medium ${className}`}
    >
      {children}
    </button>
  );
}
