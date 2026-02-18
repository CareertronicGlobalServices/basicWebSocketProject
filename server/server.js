const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// -------- EJS Setup --------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -------- Static Files (public outside server) --------
app.use(express.static(path.join(__dirname, "../public")));

// -------- Route --------
app.get("/", (req, res) => {
  res.render("chat");
});

// -------- Socket Logic --------
let users = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", ({ username, room }) => {
    users[socket.id] = username;
    socket.join(room);

    socket.emit("message", `Welcome ${username}`);
    socket.to(room).emit("message", `${username} joined the chat`);
  });

  socket.on("chatMessage", ({ msg, room }) => {
    const username = users[socket.id];
    io.to(room).emit("message", `${username}: ${msg}`);
  });

  socket.on("typing", (room) => {
    socket.to(room).emit("typing", users[socket.id] + " is typing...");
  });

  socket.on("disconnect", () => {
    const username = users[socket.id];
    if (username) {
      io.emit("message", `${username} left the chat`);
      delete users[socket.id];
    }
  });
});

// -------- Server Start --------

// server.listen(3000, () => {
//   console.log("Running on http://localhost:3000");
// });

server.listen(3000, "", () => {
  console.log("Running on lan ");
});
