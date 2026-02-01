module.exports = (io) => {
  io.on("connection", (socket) => {

    socket.on("teacherOnline", ({ teacherId }) => {
      socket.join(`teacher-${teacherId}`);
    });

    socket.on("classEndingSoon", ({ teacherId }) => {
      io.to(`teacher-${teacherId}`).emit("alert", {
        message: "⏰ Class ending soon. Next students ready."
      });
    });

  });
};