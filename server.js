const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

let users = {};

io.on("connection", socket => {

  socket.on("register", id => {
    users[id] = socket;
    console.log("User registered:", id);
  });

  socket.on("message", data => {
    const target = users[data.to];
    if (target) {
      target.emit("message", data.message);
    }
  });

  socket.on("disconnect", () => {
    for (let id in users) {
      if (users[id] === socket) {
        delete users[id];
      }
    }
  });

});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

