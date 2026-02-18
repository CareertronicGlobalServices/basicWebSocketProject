const socket = io();
let currentRoom = "";

function joinChat() {
  const username = document.getElementById("username").value;
  const room = document.getElementById("room").value;
  currentRoom = room;

  socket.emit("join", { username, room });
}

function sendMsg() {
  const msg = document.getElementById("msg").value;

  socket.emit("chatMessage", { msg, room: currentRoom });
  document.getElementById("msg").value = "";
}

socket.on("message", (msg) => {
  const div = document.createElement("div");
  div.textContent = msg;
  document.getElementById("chat").appendChild(div);
});

function typing() {
  socket.emit("typing", currentRoom);
}

socket.on("typing", (msg) => {
  document.getElementById("typing").textContent = msg;
  setTimeout(() => {
    document.getElementById("typing").textContent = "";
  }, 5000);
});
