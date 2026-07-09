import { useState } from "react"

function App() {

  const [origin, setOrigin] = useState("")        
  const [destination, setDestination] = useState("") 
  const [cargoWeight, setCargoWeight] = useState("") 
  const [containerSize, setContainerSize] = useState("20ft") 
  const [result, setResult] = useState(null)       

  async function handleSubmit() {
    if (!origin || !destination || !cargoWeight) {
      alert("Please fill in all fields!")
      return
    }

    // call our FastAPI backend with the origin city
    const response = await fetch(`http://localhost:8000/find-port?city=${origin}`)
    const data = await response.json()

    setResult(data)
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚢 Freight Procurement System</h1>
      <p style={styles.subtitle}>Find the nearest port and get freight quotes instantly</p>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Shipment Details</h2>

        <label style={styles.label}>Origin (city or ZIP code)</label>
        <input
          style={styles.input}
          placeholder="e.g. Chicago, IL"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
        />

        <label style={styles.label}>Destination</label>
        <input
          style={styles.input}
          placeholder="e.g. Mumbai, India"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <label style={styles.label}>Cargo Weight (kg)</label>
        <input
          style={styles.input}
          placeholder="e.g. 5000"
          value={cargoWeight}
          onChange={(e) => setCargoWeight(e.target.value)}
        />

        <label style={styles.label}>Container Size</label>
        <select
          style={styles.input}
          value={containerSize}
          onChange={(e) => setContainerSize(e.target.value)}
        >
          <option value="20ft">20ft container</option>
          <option value="40ft">40ft container</option>
        </select>

        <button style={styles.button} onClick={handleSubmit}>
          Find Nearest Port →
        </button>
      </div>

      {result && (
        <div style={styles.resultCard}>
          <h2 style={styles.cardTitle}>Nearest Port Found</h2>
          <p style={styles.resultText}>📍 Port: <strong>{result.port}</strong></p>
          <p style={styles.resultText}>🏷️ Type: <strong>{result.type}</strong></p>
          <p style={styles.resultText}>📏 Distance: <strong>{result.distance}</strong></p>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "32px",
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "24px",
    color: "#1a1a2e",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    color: "#444",
    marginBottom: "6px",
    marginTop: "16px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    fontSize: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxSizing: "border-box",
    outline: "none",
  },
  button: {
    marginTop: "24px",
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  resultCard: {
    marginTop: "24px",
    background: "#f0fdf4",
    border: "1px solid #86efac",
    borderRadius: "12px",
    padding: "24px",
  },
  resultText: {
    fontSize: "16px",
    color: "#166534",
    marginBottom: "8px",
  },
}

export default App