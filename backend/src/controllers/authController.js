const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


exports.register = async (req, res) => {
  try {
    console.log("📥 Register Request Received"); 

    
    const { username, email, password } = req.body; 

    const userExists = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

 
    const hashed = await bcrypt.hash(password, 10);

    
    const newUser = await pool.query(
      `INSERT INTO users (username, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, username, email`,
      [username, email, hashed]
    );
    
    console.log("✅ User Created Successfully:", newUser.rows[0].id);
    res.status(201).json({ success: true, user: newUser.rows[0] });

  } catch (err) {
    console.error("🔥 REGISTRATION ERROR:", err.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    
    const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userResult.rows.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    const user = userResult.rows[0];

   
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    
    
    res.json({ 
      success: true, 
      token, 
      user: { id: user.id, email: user.email } 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Login Error" });
  }
};