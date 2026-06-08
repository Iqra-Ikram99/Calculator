function Button({ label, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl text-xl font-semibold ${className}`}
    >
      {label}
    </button>
  );
}

export default Button;