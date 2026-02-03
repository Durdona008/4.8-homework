const { login, createAdmin } = require("../controller/auth.controller");

module.exports = (req, res) => {
  if (req.url === "/login" && req.method === "POST") {
    login(req, res);
  }

  if (req.url === "/create-admin" && req.method === "POST") {
    createAdmin(req, res);
  }
};
