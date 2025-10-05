function Card({ title, description, icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-dark-card border-2 border-neon-cyan rounded-lg p-6 cursor-pointer 
                 transition-all hover:shadow-neon-hover hover:scale-105 
                 hover:border-neon-pink group"
    >
      <div className="text-5xl mb-4 text-center group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-neon-cyan mb-2 text-center group-hover:text-neon-pink">
        {title}
      </h3>
      <p className="text-gray-400 text-center">{description}</p>
    </div>
  )
}

export default Card
