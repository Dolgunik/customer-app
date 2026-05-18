const express = require("express");
const app = express();

app.set("view engine", "pug");

app.use(express.urlencoded({ extended: true }));

let customers = [
  {
    id: "1588323375416",
    firstname: "John",
    lastname: "Johnson",
    email: "john@johnson.com",
    phone: "8233243"
  },
  {
    id: "1588323375417",
    firstname: "Mary",
    lastname: "Smith",
    email: "mary@smith.com",
    phone: "6654113"
  },
  {
    id: "1588323375418",
    firstname: "Peter",
    lastname: "North",
    email: "peter@north.com",
    phone: "901176"
  }
];

app.get("/", (req, res) => {
  res.redirect("/customers");
});

app.get("/customers", (req, res) => {
  res.render("customers", { customers });
});

app.get("/addcustomer", (req, res) => {
  res.render("addcustomer");
});

app.post("/addcustomer", (req, res) => {
  const newCustomer = {
    id: Date.now().toString(),
    firstname: req.body.firstname,
    lastname: req.body.lastname,
    email: req.body.email,
    phone: req.body.phone
  };

  customers.push(newCustomer);

  res.redirect("/customers");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});