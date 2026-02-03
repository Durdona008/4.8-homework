const fs = require("fs");
const path = require("path");

const read_file = (file) => {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "modul", file))
  );
};

const write_file = (file, data) => {
  fs.writeFileSync(
    path.join(__dirname, "..", "modul", file),
    JSON.stringify(data, null, 2)
  );
};

module.exports = { read_file, write_file };
