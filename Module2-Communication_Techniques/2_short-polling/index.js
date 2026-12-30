const express =  require("express");
const path = require("path");
const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

const data = {
  message: "Hello from the server!",
  timestamp: new Date().toISOString(),
};

app.get("/getdata", (req, res) => {
  
  res.json(data);
});

// change it to put patch in case of update data
app.get("/updatedata", (req, res) => {
  data.message = "Updated data from the server!";
  data.timestamp = new Date().toISOString();
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});