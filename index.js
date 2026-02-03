const http = require("http");
const authRoutes = require("./router/auth.routes");
const productRoutes = require("./router/product.routes");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  authRoutes(req, res);
  productRoutes(req, res);
});

server.listen(3000, () => {
  console.log("Server 3000-portda ishlayapti");
});
