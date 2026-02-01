const permissions = require("../config/permissions");

/*
  usage:
  permit("fees")
*/
exports.permit = (requiredPermission) => {
  return (req, res, next) => {
    const role = req.user.role;

    if (!permissions[role]) {
      return res.status(403).json({ message: "Role not allowed" });
    }

    if (
      permissions[role].includes("*") ||
      permissions[role].includes(requiredPermission)
    ) {
      return next();
    }

    return res.status(403).json({
      message: "Permission denied",
    });
  };
};