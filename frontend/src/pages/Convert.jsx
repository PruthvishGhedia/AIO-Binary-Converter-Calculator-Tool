import { useState } from 'react'
import axios from 'axios'
import Input from '../components/Input'
import Button from '../components/Button'
import ResultBox from '../components/ResultBox'

function Convert() {
  const [binary, setBinary] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleConvert = async () => {
    setError('')
    setResult(null)

    if (!binary.trim()) {
      setError('Please enter a binary number')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/convert/binary-to-decimal', {
        binary: binary.trim()
      })

      if (response.data.success) {
        setResult(response.data.output)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to convert. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setBinary('')
    setResult(null)
    setError('')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-neon-cyan mb-2">
          🔢 Binary to Decimal Converter
        </h2>
        <p className="text-gray-400">
          Enter a binary number (only 0s and 1s) to convert it to decimal
        </p>
      </div>

      <div className="bg-dark-card border-2 border-neon-cyan rounded-lg p-8 shadow-neon">
        <Input
          label="Binary Number"
          value={binary}
          onChange={(e) => setBinary(e.target.value)}
          placeholder="e.g., 1010, 11001, 101010"
          error={error}
        />

        <div className="flex gap-4">
          <Button
            onClick={handleConvert}
            disabled={loading}
          >
            {loading ? '⏳ Converting...' : '🚀 Convert'}
          </Button>
          
          <Button
            onClick={handleClear}
            variant="secondary"
          >
            🗑️ Clear
          </Button>
        </div>

        {result !== null && (
          <ResultBox
            result={`${binary} (binary) = ${result} (decimal)`}
          />
        )}
      </div>

      {/* Examples */}
      <div className="mt-8 bg-dark-card border border-neon-cyan/30 rounded-lg p-6">
        <h3 className="text-xl font-bold text-neon-cyan mb-3">💡 Examples:</h3>
        <div className="space-y-2 text-gray-400">
          <p>• <code className="text-neon-cyan">1010</code> → 10</p>
          <p>• <code className="text-neon-cyan">1111</code> → 15</p>
          <p>• <code className="text-neon-cyan">10000</code> → 16</p>
          <p>• <code className="text-neon-cyan">11111111</code> → 255</p>
        </div>
      </div>
    </div>
  )
}

export default Convert
