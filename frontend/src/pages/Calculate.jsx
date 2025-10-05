import { useState } from 'react'
import axios from 'axios'
import Input from '../components/Input'
import Button from '../components/Button'
import ResultBox from '../components/ResultBox'

function Calculate() {
  const [operation, setOperation] = useState('addition')
  const [binary1, setBinary1] = useState('')
  const [binary2, setBinary2] = useState('')
  const [result, setResult] = useState(null)
  const [steps, setSteps] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCalculate = async () => {
    setError('')
    setResult(null)
    setSteps('')

    if (!binary1.trim() || !binary2.trim()) {
      setError('Please enter both binary numbers')
      return
    }

    setLoading(true)

    try {
      const endpoint = operation === 'addition' 
        ? '/api/calculate/addition' 
        : '/api/calculate/subtraction'

      const response = await axios.post(endpoint, {
        binary1: binary1.trim(),
        binary2: binary2.trim()
      })

      if (response.data.success) {
        const { result: binaryResult, decimal, steps: stepText } = response.data
        setResult(`${binaryResult} (binary) = ${decimal} (decimal)`)
        setSteps(stepText)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to calculate. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setBinary1('')
    setBinary2('')
    setResult(null)
    setSteps('')
    setError('')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-neon-cyan mb-2">
          🧮 Binary Calculator
        </h2>
        <p className="text-gray-400">
          Perform addition or subtraction on binary numbers
        </p>
      </div>

      <div className="bg-dark-card border-2 border-neon-cyan rounded-lg p-8 shadow-neon">
        {/* Operation Selector */}
        <div className="mb-6">
          <label className="block text-neon-cyan font-bold mb-3">
            Select Operation
          </label>
          <div className="flex gap-4">
            <button
              onClick={() => setOperation('addition')}
              className={`flex-1 py-3 rounded font-bold transition-all ${
                operation === 'addition'
                  ? 'bg-neon-cyan text-black shadow-neon'
                  : 'bg-dark-bg border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10'
              }`}
            >
              ➕ Addition
            </button>
            <button
              onClick={() => setOperation('subtraction')}
              className={`flex-1 py-3 rounded font-bold transition-all ${
                operation === 'subtraction'
                  ? 'bg-neon-cyan text-black shadow-neon'
                  : 'bg-dark-bg border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10'
              }`}
            >
              ➖ Subtraction
            </button>
          </div>
        </div>

        <Input
          label="First Binary Number"
          value={binary1}
          onChange={(e) => setBinary1(e.target.value)}
          placeholder="e.g., 1010"
        />

        <Input
          label="Second Binary Number"
          value={binary2}
          onChange={(e) => setBinary2(e.target.value)}
          placeholder="e.g., 0110"
          error={error}
        />

        <div className="flex gap-4">
          <Button
            onClick={handleCalculate}
            disabled={loading}
          >
            {loading ? '⏳ Calculating...' : '🚀 Calculate'}
          </Button>
          
          <Button
            onClick={handleClear}
            variant="secondary"
          >
            🗑️ Clear
          </Button>
        </div>

        {result && (
          <ResultBox result={result} steps={steps} />
        )}
      </div>

      {/* Examples */}
      <div className="mt-8 bg-dark-card border border-neon-cyan/30 rounded-lg p-6">
        <h3 className="text-xl font-bold text-neon-cyan mb-3">💡 Examples:</h3>
        <div className="space-y-2 text-gray-400">
          <p><strong className="text-neon-cyan">Addition:</strong></p>
          <p className="ml-4">• <code className="text-neon-cyan">1010 + 0110</code> = 10000 (10 + 6 = 16)</p>
          <p className="ml-4">• <code className="text-neon-cyan">1111 + 0001</code> = 10000 (15 + 1 = 16)</p>
          <p className="mt-3"><strong className="text-neon-cyan">Subtraction:</strong></p>
          <p className="ml-4">• <code className="text-neon-cyan">1010 - 0110</code> = 0100 (10 - 6 = 4)</p>
          <p className="ml-4">• <code className="text-neon-cyan">1111 - 0101</code> = 1010 (15 - 5 = 10)</p>
          <p className="mt-3 text-yellow-500">⚠️ Note: Subtraction is unsigned only. First number must be ≥ second number.</p>
        </div>
      </div>
    </div>
  )
}

export default Calculate
