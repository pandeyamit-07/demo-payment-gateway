require("dotenv").config(); // 👈 VERY IMPORTANT (line 1)


const Razorpay = require("razorpay");
const cors = require("cors");
const express = require("express");


const app = express();
app.use(express.json());
app.use(cors());

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});


// create order
app.post("/create-order", async (req, res) => {
  const options = {
    amount: 500, // 500 rupees (paise me)
    currency: "INR",
    receipt: "order_rcptid_11"
  };

  const order = await razorpay.orders.create(options);
  res.json(order);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

