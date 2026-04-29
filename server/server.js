const express = require("express");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const path = require("path");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// ================= ENV =================
const EMAIL = process.env.EMAIL;
const PASSWORD = process.env.PASSWORD;
const SECRET = process.env.JWT_SECRET;

// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === EMAIL && password === PASSWORD) {
    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

// ================= AUTH MIDDLEWARE =================
function auth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.status(403).json({ message: "No token" });

  try {
    jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// ================= PDF ROUTE =================
app.get("/pdf", auth, (req, res) => {
  const filePath = path.join(
    __dirname,
    "storage",
    "MyAccountsPasswords.pdf"
  );

  res.sendFile(filePath);
});

// ================= HOME TEST =================
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ================= PORT FIX (IMPORTANT FOR RAILWAY) =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
