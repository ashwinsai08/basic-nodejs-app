const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello from Node.js app running in Kubernetes!, This could be version 2");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});