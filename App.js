import React, { useState } from "react";

function EmiCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");

  const calculateEmi = () => {
    if (!principal || !rate || !tenure) {
      setError("All fields are required");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    const P = parseFloat(principal);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseInt(tenure);

    if (P <= 0 || R <= 0 || N <= 0) {
      setError("Please enter valid positive values");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayment = emiValue * N;
    const interest = totalPayment - P;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interest.toFixed(2));
    setError("");
  };

  return (
    <div style={styles.gradientBackground}>
      <div style={styles.glassCard}>
        <div style={styles.header}>
          <span role="img" aria-label="calculator" style={styles.icon}>🧮</span>
          <h2 style={styles.title}>EMI Calculator</h2>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Loan Amount (₹):</label>
          <input type="number" value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            style={styles.input}
            placeholder="Enter amount"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Annual Interest Rate (%):</label>
          <input type="number" value={rate}
            onChange={(e) => setRate(e.target.value)}
            style={styles.input}
            placeholder="Enter rate"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Loan Tenure (Months):</label>
          <input type="number" value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            style={styles.input}
            placeholder="Enter months"
          />
        </div>
        <button onClick={calculateEmi} style={styles.button}>Calculate EMI</button>
        {error && <p style={styles.error}>{error}</p>}
        {emi && (
          <div style={styles.resultBox}>
            <h3 style={styles.resultTitle}>Results</h3>
            <p>Loan Amount: <strong>₹{principal}</strong></p>
            <p>Monthly EMI: <strong>₹{emi}</strong></p>
            <p>Total Interest: <strong>₹{totalInterest}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  gradientBackground: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #71aaf5ff 0%, #587aadff 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  glassCard: {
    padding: "32px 28px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.25)",
    boxShadow: "0 8px 40px rgba(160,96,255,0.17)",
    backdropFilter: "blur(12px)",
    border: "1.5px solid rgba(255,255,255,0.18)",
    minWidth: "340px",
    textAlign: "center",
    transition: "box-shadow 0.3s",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  },
  icon: { fontSize: "2.2rem", marginRight: "10px" },
  title: {
    marginBottom: "0",
    color: "#4e7a9eff",
    fontWeight: "700",
    fontSize: "1.5rem",
    letterSpacing: "0.5px",
  },
  formGroup: { marginBottom: "17px", textAlign: "left" },
  label: { fontSize: "1em", color: "#222", fontWeight: "500", marginBottom: "6px", display: "block" },
  input: {
    width: "100%",
    padding: "11px",
    borderRadius: "11px",
    border: "none",
    background: "rgba(255,255,255,0.6)",
    fontSize: "1em",
    boxShadow: "0 2px 8px rgba(106, 127, 158, 0.14)",
    marginBottom: "3px",
    outline: "none",
    transition: "background 0.2s",
  },
  button: {
    width: "100%",
    padding: "12px 0",
    fontSize: "1.1em",
    fontWeight: "bold",
    background: "linear-gradient(90deg, #205274ff 0%, #134268ff 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    boxShadow: "0 2px 16px rgba(160,96,255,0.19)",
    marginTop: "10px",
    marginBottom: "6px",
    transition: "background 0.3s",
  },
  resultBox: {
    marginTop: "20px",
    background: "rgba(255,255,255,0.8)",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #e1b9fa",
    color: "#663399",
    fontWeight: "500",
    boxShadow: "0 1px 8px rgba(240,113,205,0.09)",
  },
  resultTitle: {
    color: "#FA71CD",
    marginBottom: "10px",
  },
  error: { color: "#e74c3c", marginTop: "8px", fontWeight: "500" },
};

export default EmiCalculator;
