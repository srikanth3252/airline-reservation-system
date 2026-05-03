const express = require("express");
const db = require("./db");
const cors=require("cors")
const app = express();
app.use(cors())
app.use(express.json());

app.post("/search-flights", (req, res) => {
  const { source, destination, date } = req.body;

  const query = `
    SELECT * FROM flights 
    WHERE source=? AND destination=? AND departure_date=?`;

  db.query(query, [source,destination, date], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "DB error" });
    }
    res.json(result);
  });
});



app.post("/add-passenger", (req, res) => {
  const { name, mobile } = req.body;

  const query = "INSERT INTO passengers (name, mobile) VALUES (?, ?)";

  db.query(query, [name, mobile], (err, result) => {
    if (err) return res.status(500).json({ message: "Error" });

    res.json({ passenger_id: result.insertId });
  });
});

app.post("/book-flight", (req, res) => {
  const { passenger_id, flight_id } = req.body;

  const query = "INSERT INTO bookings (passenger_id, flight_id) VALUES (?, ?)";

  db.query(query, [passenger_id, flight_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error" });

    res.json({ booking_id: result.insertId });
  });
});


app.listen(4000,()=>{
    console.log("server is running at port 4000");
})