export const notFound = (req, res) =>
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });

// Express 5 forwards errors from async handlers here automatically.
export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.code === 11000) return res.status(409).json({ success: false, message: "That value already exists (check the slug or email)" });
  if (err.type === "entity.parse.failed") err.message = "Invalid JSON";
  const status = ["ValidationError", "CastError", "MulterError"].includes(err.name) ? 400 : err.status || 500;
  if (status === 400 && err.name !== "Error" && err.name !== "SyntaxError") err.message = "Invalid input";
  if (status >= 500) console.error(err);
  res.status(status).json({ success: false, message: status >= 500 ? "Internal server error" : err.message });
};
