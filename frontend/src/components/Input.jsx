function Input({ label, value, onChange, placeholder, error }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-neon-cyan font-bold mb-2">
          {label}
        </label>
      )}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-dark-card border-2 ${
          error ? 'border-red-500' : 'border-neon-cyan'
        } rounded px-4 py-3 text-neon-cyan placeholder-gray-600
                   focus:outline-none focus:shadow-neon transition-all
                   font-mono text-lg`}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">⚠ {error}</p>
      )}
    </div>
  )
}

export default Input
