module.exports = (io) => {
  io.on("connection", (socket) => {

    socket.on("studentOnline", ({ studentId }) => {
      socket.join(`student-${studentId}`);
    });

    socket.on("notifyClassStart", ({ studentId, title }) => {
      io.to(`student-${studentId}`).emit("notification", {
        message: `📚 Class "${title}" starting in 5 minutes`
      });
    });

  });
};