
const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// otp generator
function generate() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// transaction id generator
function generatetransactionid() 
{
  const prefix = "TXN";
  const timestamp = Date.now(); // current time in ms
  const random = Math.floor(1000 + Math.random() * 9000);

  return `${prefix}${timestamp}${random}`;// returns transation id
}

// route for generate-transaction-id
app.get("/generate-transaction-id", (req, res) => {
  return res.status(200).json({ message: generatetransactionid() });
});

//
let storeotp = {};


// send otp route for login page && paymentspage 
app.post("/send-otp", (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ message: "Mobile number is required" });
  }

  storeotp[phone] = generate();

  console.log(`OTP for ${phone}: ${storeotp[phone]}`);

  res.status(200).json({ message: "OTP sent successfully" });
});


// verify otp route for login page && paymentspage 

app.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone and OTP are required" });
  }

  if (!storeotp[phone]) {
    return res.status(400).json({ message: "No OTP found. Please request again." });
  }

  if (otp === storeotp[phone]) {
    delete storeotp[phone];
    return res.status(200).json({ message: "otp is verified" });
  } else {
    return res.status(400).json({ message: "Invalid OTP" });
  }
});




// port 3000
app.listen(port, () => {
  console.log("Server running on port 3000");
});

