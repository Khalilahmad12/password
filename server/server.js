const express = require("express");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const path = require("path");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

const EMAIL = process.env.EMAIL;
const PASSWORD = process.env.PASSWORD;
const SECRET = process.env.JWT_SECRET;

// 🔐 Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === EMAIL && password === PASSWORD) {
    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

// 🔒 Middleware
function auth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.sendStatus(403);

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.sendStatus(401);
  }
}

// 📄 Secure PDF route
app.get("/pdf", auth, (req, res) => {
  const filePath = path.join(__dirname, "storage", "MyAccountsPasswords.pdf");
  res.sendFile(filePath);
});

app.listen(5000, () => console.log("Server running on port 5000")); 