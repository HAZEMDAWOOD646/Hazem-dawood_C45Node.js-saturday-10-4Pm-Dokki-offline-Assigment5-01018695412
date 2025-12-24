const express = require("express");
const app = express();
const db = require("./DB")

app.use(express.json());

//---- Suppliers ---- //
app.post("/suppliers", (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  db.query(
    "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
    [SupplierName, ContactNumber],
    err => {
      if (err) return res.send(err);
      res.send("Supplier added");
    }
  );
});

//---- Products ---- //
app.post("/products", (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  db.query(
    "INSERT INTO Products VALUES (NULL, ?, ?, ?, ?)",
    [ProductName, Price, StockQuantity, SupplierID],
    err => {
      if (err) return res.send("Invalid Supplier ID");
      res.send("Product added");
    }
  );
});

//--- Sales ---- //
app.post("/sales", (req, res) => {
  const { ProductID, QuantitySold, SaleDate } = req.body;

  db.query(
    "INSERT INTO Sales VALUES (NULL, ?, ?, ?)",
    [ProductID, QuantitySold, SaleDate],
    err => {
      if (err) return res.send("Invalid Product ID");

      db.query(
        "UPDATE Products SET StockQuantity = StockQuantity - ? WHERE ProductID = ?",
        [QuantitySold, ProductID]
      );

      res.send("Sale recorded");
    }
  );
});

//---- View Products ---- */
app.get("/products", (req, res) => {
  db.query("SELECT * FROM Products", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Server running");
});
