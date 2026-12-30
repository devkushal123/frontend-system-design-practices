const bodyParser = require("body-parser");
const express =  require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(bodyParser.json()); // Middleware to parse JSON request bodies
// webhook endpoint to receive data from external service
app.post("/webhook", (req, res) => {
  // process the incoming data from the webhook
  console.log("Received webhook data:", req.body);
  res.status(200).send("Webhook received successfully");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});