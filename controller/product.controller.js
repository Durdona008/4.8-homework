const { read_file, write_file } = require("../api/file-system");
const { v4: uuid } = require("uuid");

const getProducts = (req, res) => {
  res.end(JSON.stringify(read_file("product.json")));
};

const getOne = (req, res, id) => {
  const products = read_file("product.json");
  const product = products.find(p => p.id === id);
  res.end(JSON.stringify(product));
};

const create = (req, res) => {
  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    const products = read_file("product.json");
    products.push({ id: uuid(), ...JSON.parse(body) });
    write_file("product.json", products);
    res.end(JSON.stringify({ message: "Qo‘shildi" }));
  });
};

const update = (req, res, id) => {
  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    let products = read_file("product.json");
    products = products.map(p =>
      p.id === id ? { ...p, ...JSON.parse(body) } : p
    );
    write_file("product.json", products);
    res.end(JSON.stringify({ message: "Yangilandi" }));
  });
};

const remove = (req, res, id) => {
  const products = read_file("product.json")
    .filter(p => p.id !== id);
  write_file("product.json", products);
  res.end(JSON.stringify({ message: "O'chirildi" }));
};

module.exports = {
  getProducts,
  getOne,
  create,
  update,
  remove
};
