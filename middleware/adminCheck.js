const adminCheck = (req, res, next) => {
  const { role } = req.body;

  if (role !== "admin") {
    return res.status(403).json({
      message: "Access denied ❌ Admin only"
    });
  }

  next(); // allow request
};

module.exports = adminCheck;
