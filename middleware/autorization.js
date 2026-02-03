module.exports = (roles = []) => {
  return (req, res) => {
    const role = req.headers.role;

    if (!role) {
      return res.end(
        JSON.stringify({ message: "Role yo‘q" })
      );
    }

    if (!roles.includes(role)) {
      return res.end(
        JSON.stringify({ message: "Ruxsat yo‘q" })
      );
    }
  };
};
