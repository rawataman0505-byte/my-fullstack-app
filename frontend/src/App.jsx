import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // Call backend API
    fetch("http://13.60.181.186:3001/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Error fetching data"));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React + Vite + Backend API</h1>
      <p style={{ fontSize: "20px", color: "green" }}>{message}</p>
    </div>
  );
}

export default App;
