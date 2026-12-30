const express =  require("express");
const path = require("path");
const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

let data = "Initial Data!";
const waitingClients = [];
app.get("/getdata", (req, res) => {
  if(data!== req.query.lastUsedData){
    res.json({ data });
  } else{
    waitingClients.push(res);
  }
});

// hit url like http://localhost:3000/updatedata?lastUsedData="test data" to update the data and notify all waiting clients
// change it to put patch in case of update data
app.get("/updatedata", (req, res) => {
  const updatedData = req.query.lastUsedData;
  if (updatedData === undefined) {
    res.status(400).send("Missing data query parameter");
    return;
  }
  data = updatedData;
  while(waitingClients.length > 0){
    const clientRes = waitingClients.pop();
    clientRes.json({ data });
  }
  res.send("Data updated successfully");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});