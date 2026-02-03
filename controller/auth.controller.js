const { read_file, write_file } = require("../api/file-system");
const { v4: uuid } = require("uuid");

const login = (req, res) => {
  let body = "";

  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    const { username, password } = JSON.parse(body);
    const users = read_file("auth.json");

    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      return res.end(JSON.stringify({ message: "Login xato" }));
    }

    res.end(JSON.stringify({ role: user.role }));
  });
};

const createAdmin = (req, res) => {
  if (req.headers.role !== "superadmin") {
    return res.end(
      JSON.stringify({ message: "Faqat superadmin" })
    );
  }

  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    const users = read_file("auth.json");
    const data = JSON.parse(body);

    users.push({
      id: uuid(),
      username: data.username,
      password: data.password,
      role: "admin"
    });

    write_file("auth.json", users);
    res.end(JSON.stringify({ message: "Admin yaratildi" }));
  });
};

module.exports = { login, createAdmin };
