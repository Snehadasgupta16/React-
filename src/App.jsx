import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { InputBox } from './components'
import useCurrencyInfo from './customhooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
  
  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }


  return (
  
    <div
  style={{
    
    width: "100%",
    minHeight: "100vh",  // ✅ lets it grow with content
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    
  }}
  >

    <div 
      style={{
        background: "rgba(255,255,255,0.25)",  // semi-transparent
        backdropFilter: "blur(10px)",          // glass effect
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        width: "380px", 
       
        borderRadius: "12px",
       
        textAlign: "center",
  
      }}
    >
      {/* From Section */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "8px", color: "black", fontWeight:"bold" }}>From</label>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <select 
          value={from} 
          onChange={(e) => setFrom(e.target.value)} 
          style={{ width: "100%", marginTop: "10px", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        >
          {options.map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </select>
      </div>

      {/* Swap Button */}
      <div style={{ textAlign: "center", marginBottom: "15px" }}>
        <button 
          type="button"
          onClick={swap}
          style={{ padding: "6px 15px", borderRadius: "8px", border: "none", background: "#2563eb", color: "white", cursor: "pointer" }}
        >
          Swap
        </button>
      </div>

      {/* To Section */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "8px", color: "black", fontWeight:"bold" }}>To</label>
        <input 
          type="number" 
          value={convertedAmount} 
          disabled 
          style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", background: "#f3f3f3" }}
        />
        <select 
          value={to} 
          onChange={(e) => setTo(e.target.value)} 
          style={{ width: "100%", marginTop: "10px", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        >
          {options.map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </select>
      </div>

      {/* Convert Button */}
      <button 
        type="submit"
        onClick={convert}
        style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: "bold" }}
      >
        Convert {from.toUpperCase()} to {to.toUpperCase()}
      </button>
    </div>
  </div>
  
  )
}

export default App
