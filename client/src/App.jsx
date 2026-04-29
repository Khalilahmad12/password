import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    try {
      const res = await axios.post("https://handsome-achievement-production.up.railway.app/login", {
        email,
        password,
      });
      setToken(res.data.token);
    } catch {
      setError("Invalid email or password");
    }
  };

  const loadPdf = async () => {
    const res = await axios.get("https://handsome-achievement-production.up.railway.app/pdf", {
      headers: { Authorization: token },
      responseType: "blob",
    });

    const url = URL.createObjectURL(res.data);
    setPdfUrl(url);
  };

  return (
    <div className="app">
      {!token ? (
        <div className="login-box">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={login}>Sign In</button>
        </div>
      ) : (
        <div className="pdf-container">
          {!pdfUrl ? (
            <button className="open-btn" onClick={loadPdf}>
              Open Document
            </button>
          ) : (
            <iframe src={pdfUrl} title="PDF" className="pdf-full" />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
