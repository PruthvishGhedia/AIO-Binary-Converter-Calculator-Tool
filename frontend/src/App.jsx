import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Convert from './pages/Convert'
import Calculate from './pages/Calculate'
import Layout from './components/Layout'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/convert" element={<Convert />} />
          <Route path="/calculate" element={<Calculate />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
