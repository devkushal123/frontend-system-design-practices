const express =  require("express");
const path = require("path");
const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

app.get("/sse", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");  

  res.write('data:welcome to server sent events \n\n');

  const intervalId = setInterval(() => {
    res.write(`data: Server Time ${new Date().toISOString()} \n\n`);
  }, 5000);
  req.on("close", () => {
    console.log("Client disconnected");
    clearInterval(intervalId);
    res.end();
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});