import { useState } from 'react'
import './App.css'

const rates = {
       USD: 1,
    EUR: 50,
     INR: 80,
}

function App() {
  const [amount, setAmount] = useState(1)
   const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
    const [result, setResult] = useState(null)

  const convert = () => {
  const converted = (amount / rates[from]) * rates[to]
    setResult(converted)
  }

  return (
    <div >
        <h2>Currency Converter</h2>
       <div>
        <input
            type="number"
          value={amount}
          min="0"
            onChange={e => setAmount(Number(e.target.value))}
          style={{ width: 100 }}
        />
        <select value={from} onChange={e => setFrom(e.target.value)}>
           {Object.keys(rates).map(cur => (
            <option key={cur} value={cur}>{cur}</option>
            ))}
        </select>
        <span >to</span>
         <select value={to} onChange={e => setTo(e.target.value)}>
          {Object.keys(rates).map(cur => (
            <option key={cur} value={cur}>{cur}</option>
            ))}
        </select>
      </div>
       <button onClick={convert}>
        Convert
      </button>
      {result !== null && (
        <div>
         <strong>Result:</strong> {result} {to}
        </div>
      )}
    </div>
  )
}

export default App