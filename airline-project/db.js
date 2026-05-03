const mysql = require('mysql2');

const db = mysql.createConnection({
    host: "localhost",
    user: "srikanth",
    password: "Srikanth@7569@",
    database: "airlines"
});

db.connect((err) => {
    if (err) {
        console.error("DB Error:", err);
    } else {
        console.log("Connected to MySQL ✅");
    }
});

module.exports = db;