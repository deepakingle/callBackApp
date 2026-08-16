const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 8080;

// Path to the log file in the same directory
const logFile = path.join(__dirname, 'server.log');

// Middleware to parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.all('/mock/api/pgResponse', (req, res) => {
  // 1. The JSON payload to send back
  const responsePayload = {
    status: "success",
    responseCode: "0000",
    response: "Callback recieved, thank you"
  };

  // 2. Format the data we want to log
  const logEntry = {
    timestamp: new Date().toISOString(),
    request: {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      query: req.query,
      body: req.body // This captures the PG callback data
    },
    response: responsePayload
  };

  // 3. Write the log entry to server.log
  // We stringify it with formatting (2 spaces) and add a separator for readability
  const logString = `\n[${logEntry.timestamp}]\n` + JSON.stringify(logEntry, null, 2) + '\n--------------------------------------------------\n';
  
  fs.appendFile(logFile, logString, (err) => {
    if (err) {
      console.error("Failed to write to log file:", err);
    }
  });

  // 4. Send the actual response to the caller
  res.json(responsePayload);
});

// Start the server
app.listen(port, () => {
  console.log(`Mock server is running at http://localhost:${port}`);
  console.log(`Logging traffic to: ${logFile}`);
});