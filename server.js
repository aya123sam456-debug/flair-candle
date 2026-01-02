import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/* MYSQL CONNECTION POOL */

const db = mysql.createPool({
  connectionLimit: 10,
  host: "localhost",
  user: "root",
  password: "",
  database: "flair_candle",
  port:3306,
});

/* Test DB connection */
db.query("SELECT 1", (err) => {
  if (err) {
    console.error(" MySQL connection failed");
    console.error(err);
  } else {
    console.log(" Connected to MySQL database");
  }
});

/* CANDLES */

app.get("/candles", (req, res) => {
  const q = "SELECT * FROM candles";
  db.query(q, (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(data);
  });
});

app.post("/candles", (req, res) => {
  const { name, image, price } = req.body;

  const q = "INSERT INTO candles (name, image, price) VALUES (?,?,?)";
  db.query(q, [name, image, price], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Candle added", id: result.insertId });
  });
});

app.put("/candles/:id", (req, res) => {
  const { name, image, price } = req.body;

  const q = "UPDATE candles SET name=?, image=?, price=? WHERE id=?";
  db.query(q, [name, image, price, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Candle updated");
  });
});

app.delete("/candles/:id", (req, res) => {
  const q = "DELETE FROM candles WHERE id=?";
  db.query(q, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({
      message: "Candle deleted",
      affectedRows: result.affectedRows,
    });
  });
});


/*SCENTS*/ 
app.get("/scents", (req, res) => {
  const q = "SELECT * FROM scents";
  db.query(q, (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(data);
  });
});

app.post("/scents", (req, res) => {
  const { name, description} = req.body;

  const q = "INSERT INTO scents (name, description) VALUES (?,?)";
  db.query(q, [name, description], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Scent added", id: result.insertId });
  });
});

app.put("/scents/:id", (req, res) => {
  const { name, description } = req.body;

  const q = "UPDATE scents SET name=?, description=? WHERE id=?";
  db.query(q, [name, description, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Scent updated");
  });
});

app.delete("/scents/:id", (req, res) => {
  const q = "DELETE FROM scents WHERE id=?";
  db.query(q, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({
      message: "Scent deleted",
      affectedRows: result.affectedRows,
    });
  });
});


/* COURSE REGISTRATION */

app.post("/register-course", (req, res) => {
  const { full_name, email, message } = req.body;

  const q =
    "INSERT INTO course_registrations (full_name, email, message) VALUES (?,?,?)";
  db.query(q, [full_name, email, message], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Registered");
  });
});

app.get("/admin/registrations", (req, res) => {
  db.query("SELECT * FROM course_registrations", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

/*ORDERS*/

app.post("/orders", (req, res) => {
  const { full_name, phone, address, notes, items } = req.body;

  const q =
    "INSERT INTO orders (full_name, phone, address, notes) VALUES (?,?,?,?)";

  db.query(q, [full_name, phone, address, notes], (err, result) => {
    if (err) return res.status(500).json(err);

    const orderId = result.insertId;

    items.forEach((item) => {
      db.query(
        "INSERT INTO order_items (order_id, candle_name, price, quantity) VALUES (?,?,?,?)",
        [orderId, item.candle_name, item.price, item.quantity]
      );
    });

    res.json("Order placed");
  });
});

app.get("/admin/orders", (req, res) => {
  const q = `
    SELECT o.id, o.full_name, o.phone,
           i.candle_name, i.price, i.quantity
    FROM orders o
    JOIN order_items i ON o.id = i.order_id
  `;
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Backend running on http://localhost:${PORT}`);
});
