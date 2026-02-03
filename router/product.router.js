const controller = require("../controller/product.controller");
const authorization = require("../middleware/authorization");

module.exports = (req, res) => {
  const id = req.url.split("/")[2];

  if (req.url === "/products" && req.method === "GET") {
    controller.getProducts(req, res);
  }

  if (req.url.startsWith("/products/") && req.method === "GET") {
    controller.getOne(req, res, id);
  }

  if (req.url === "/products" && req.method === "POST") {
    authorization(["admin", "superadmin"])(req, res);
    controller.create(req, res);
  }

  if (req.url.startsWith("/products/") && req.method === "PUT") {
    authorization(["admin", "superadmin"])(req, res);
    controller.update(req, res, id);
  }

  if (req.url.startsWith("/products/") && req.method === "DELETE") {
    authorization(["admin", "superadmin"])(req, res);
    controller.remove(req, res, id);
  }
};
