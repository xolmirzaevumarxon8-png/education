const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded; // { id, role }

      next();
    } catch (error) {
      res.status(401).json({ message: 'Avtorizatsiyadan o\'tishda xatolik (Noto\'g\'ri token)' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Avtorizatsiyadan o\'tish kerak, token yo\'q' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Sizda bu amalni bajarish uchun ruxsat yo\'q' });
    }
    next();
  };
};

module.exports = { protect, authorize };
