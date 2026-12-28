const path = require('path');
const bodyParser = require('body-parser');
const express = require('express');
const client = require('./client');
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// todo: to expose rest call 
// which internally calls grpc server functions using grpc client
app.get("/", (req, res)=>{
  client.getAll(null, (err, response) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error retrieving customers');
    } else {
      res.send(response.customers);
    }
  });
});

app.post("/create", (req, res)=>{
  let newCustomer = { 
    name: "Alice Johnson",
    email: "  dsdsds@example.com",
    age: 28,
    address: "789 Pine Rd, Anywhere, USA" 
  }
  client.insert(newCustomer, (err, response) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error creating customer');
    } else {
      res.send(response.customer);
    }
  });
});

app.post("/update", (req, res)=>{
  const updatedCustomer = {
    id: 1,
    name: "John Doe Updated",
    email: "  dsdsds@example.com",
    age: 31,
    address: "123 Main St, Anytown, USA"
  };
  client.update(updatedCustomer, (err, response) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error updating customer');
    } else {
      res.send(response.customer);
    }
  });
});

app.post("/remove/:id", (req, res) => {
  const customerToDelete = {
    id: parseInt(req.params.id)
  };
  client.remove(customerToDelete, (err, response) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error deleting customer');
    } else {
      res.send(response);
    }
  });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});