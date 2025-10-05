function Button({ children, onClick, variant = 'primary', disabled = false }) {
  const baseClasses = 'px-6 py-3 rounded font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-neon-cyan text-black hover:shadow-neon-hover hover:scale-105',
    secondary: 'bg-transparent border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </button>
  )
}

export default Button
