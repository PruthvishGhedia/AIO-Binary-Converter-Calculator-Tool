function ResultBox({ result, steps }) {
  if (!result) return null

  return (
    <div className="mt-6 bg-dark-card border-2 border-neon-cyan rounded-lg p-6 shadow-neon">
      <h3 className="text-2xl font-bold text-neon-cyan mb-4">✨ Result</h3>
      
      <div className="bg-black/50 rounded p-4 mb-4">
        <p className="text-3xl font-mono text-neon-pink text-center">
          {result}
        </p>
      </div>

      {steps && (
        <div className="mt-4">
          <h4 className="text-lg font-bold text-neon-cyan mb-2">📝 Step-by-Step:</h4>
          <pre className="bg-black/50 rounded p-4 text-gray-300 text-sm overflow-x-auto whitespace-pre-wrap">
            {steps}
          </pre>
        </div>
      )}
    </div>
  )
}

export default ResultBox
