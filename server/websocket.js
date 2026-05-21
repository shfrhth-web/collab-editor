const http = require("http");
const WebSocket = require("ws");

// ✅ correct import (supported)
const { setupWSConnection } = require("y-websocket/bin/utils");

const server = http.createServer();
const wss = new WebSocket.Server({ server });

wss.on("connection", (conn, req) => {
  setupWSConnection(conn, req);
});

server.listen(1234, "0.0.0.0", () => {
  console.log("✅ WebSocket running on ws://0.0.0.0:1234");
});