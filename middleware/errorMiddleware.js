// 404 error
const notFound = (req, res, next) => {
  res.status(404).json({
    message: "Route not found",
  });
};

// for the server error
const errorHandler = (err, req, res, next) => {
  console.log(err.stack);

  res.status(500).json({
    message: "Server Error",
  });
};

module.exports = {
  notFound,
  errorHandler,
};
