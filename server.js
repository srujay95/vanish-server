const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

const users = {};

io.on("connection", (socket) => {

    console.log("Device connected");

    socket.on("register", (deviceId) => {

        users[deviceId] = socket;

        console.log("Registered:", deviceId);
    });

    socket.on("message", (data) => {

        const to = data.to;
        const message = data.message;

        console.log("Message:", message, "To:", to);

        if (users[to]) {

            users[to].emit("message", {
                message: message
            });
        }
    });

    socket.on("disconnect", () => {

        console.log("Device disconnected");

        for (let id in users) {

            if (users[id] === socket) {

                delete users[id];
                break;
            }
        }
    });
});

server.listen(3000, () => {

    console.log("Server running on port 3000");
});


