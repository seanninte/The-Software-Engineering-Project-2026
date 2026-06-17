const express = require("express"); // Variables for express server and sqlite databases
const path = require("path");
const app = express();
const sqlite3 = require("sqlite3").verbose();
app.use(express.json());



const db = new sqlite3.Database('datasource.db', (err) => {  // Connects server to datasource.db file containing menu, orders and accounts tables
  if (err) { 
    console.error('not connected', err); }
  else { 
    console.log('connected to datasource.db') }}); // States status whether connection to database was successful or not in terminal


  
app.get("/api/menu", (req, res) => { // app.get allows menu data to be used and retrieved
  db.all("SELECT * FROM menu", [], (err, rows) => {  // SQL statement gets all foods from the menu table
  if (err) { 
    res.status(500).json(err); 
    return; } 
    res.json({ 
      menu: rows 
    }); 
  }); 
});



app.get("/api/orders", (req, res) => {
  db.all("SELECT * FROM orders", [], (err, rows) => { // SQL statement gets all order entries in orders table 
    res.json({
      orders: rows
    });
  });
});


app.post("/api/orders", (req, res) => { // Collects user submitted order data to orders table
  const orderID = req.body.orderID; // req.body collects all data from newOrder object
  const cartItems = JSON.stringify(req.body.cartItems); // Items in cart list added to database in JSON form
  const totalPrice = req.body.totalPrice;
  const pickup_time = req.body.pickup_time;
  const order_status = req.body.order_status;

  db.run( // run() performs SQL command for adding user order into orders database
    "INSERT INTO orders VALUES (?, ?, ?, ?, ?)", // "?" placeholders are replaced with order details
    [orderID, cartItems, totalPrice, pickup_time, order_status], 
    (err) => {
      if (err) { 
        res.status(500).send(err); 
    }
    res.send("Order added");
  }
);
});



app.post("/api/accounts", (req, res) => { // Retrieves data from accounts database table to validate user details
  const username = req.body.username; // req.body collects user input username and password
  const password = req.body.password;

  db.get( // SQL statement checks if username and password are in the accounts table
    "SELECT * FROM accounts WHERE username = ? AND password = ?", // "?" placeholders are replaced with order details
    [username, password],
    (err, row) => { 
      res.json(row);
    });
});


app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public/home.html")); // Website opens with home.html
});



app.use(express.static(path.join(__dirname, "public")));






app.listen(8000, () => console.log("Server is running on Port 8000, visit http://localhost:8000/ or http://127.0.0.1:8000 to access your website")); // Activates express server, shows link to website