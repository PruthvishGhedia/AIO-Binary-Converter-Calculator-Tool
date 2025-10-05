import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-neon-cyan mb-4 neon-text">
          Welcome to Binary Converter
        </h2>
        <p className="text-xl text-gray-400">
          Choose a tool to get started with binary operations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card
          title="Binary to Decimal"
          description="Convert binary numbers to decimal format"
          icon="🔢"
          onClick={() => navigate('/convert')}
        />
        
        <Card
          title="Binary Calculator"
          description="Perform addition and subtraction on binary numbers"
          icon="🧮"
          onClick={() => navigate('/calculate')}
        />
      </div>

      {/* Info Section */}
      <div className="mt-16 bg-dark-card border border-neon-cyan/30 rounded-lg p-8">
        <h3 className="text-2xl font-bold text-neon-cyan mb-4">ℹ️ About This Project</h3>
        <div className="text-gray-400 space-y-2">
          <p>
            <strong className="text-neon-cyan">Purpose:</strong> Educational tool for learning binary number systems
          </p>
          <p>
            <strong className="text-neon-cyan">Features:</strong> Binary-to-Decimal conversion, Binary addition & subtraction
          </p>
          <p>
            <strong className="text-neon-cyan">Tech Stack:</strong> React + Vite (Frontend) | Node.js + Express (Backend)
          </p>
          <p>
            <strong className="text-neon-cyan">Deployment:</strong> Designed for Ubuntu server hosting with Nginx
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
