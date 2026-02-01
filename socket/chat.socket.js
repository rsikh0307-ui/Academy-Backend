module.exports = (io) => {
  io.on("connection", (socket) => {

    socket.on("joinRoom", ({ room }) => {
      socket.join(room);
    });

    socket.on("sendMessage", async ({ room, user, message }) => {
      io.to(room).emit("receiveMessage", { user, message, time: new Date() });
    });

    /* ADMIN DELETE MESSAGE */
    socket.on("deleteMessage", ({ room, messageId }) => {
      io.to(room).emit("messageDeleted", messageId);
    });

    /* ADMIN MUTE USER */
    socket.on("muteUser", ({ room, userId }) => {
      io.to(room).emit("userMuted", userId);
    });

  });
};
