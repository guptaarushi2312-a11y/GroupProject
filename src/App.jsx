import { useState } from 'react'
import './App.css'
import Navbar from "./Components/Navbar"
import Contact from "./Components/Contact"

function App() {
  const [showForm, setShowForm] = useState(false)
  const [showContact, setShowContact] = useState(false)

  return (
    <>
      <Navbar />

      {/* HOME PAGE */}
      {!showContact && (
        <div style={{ textAlign: "center", marginTop: "120px" }}>

          <h1>🌾 AI Crop Recommendation System</h1>

          <p>
            Get AI-powered crop suggestions based on your soil, weather, and water conditions.
          </p>

          <button
            onClick={() => setShowForm(true)}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              marginTop: "20px"
            }}
          >
            Get Recommendation
          </button>

          {showForm && (
            <div style={{ marginTop: "30px" }}>

              <h2>Enter Details</h2>

              <input placeholder="Location" /><br /><br />

              <select>
                <option>Soil Type</option>
                <option>Loamy</option>
                <option>Clay</option>
              </select><br /><br />

              <select>
                <option>Season</option>
                <option>Kharif</option>
                <option>Rabi</option>
              </select><br /><br />

              <select>
                <option>Water</option>
                <option>Low</option>
                <option>High</option>
              </select>

            </div>
          )}
        </div>
      )}

      {/* CONTACT PAGE */}
      {showContact && <Contact />}
    </>
  )
}

export default App