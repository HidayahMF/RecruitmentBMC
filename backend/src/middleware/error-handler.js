export function notFoundHandler(request, response) {
  response.status(404).json({ message: `Route not found: ${request.method} ${request.path}` });
}

export function errorHandler(error, _request, response, _next) {
  if (!Number.isInteger(error.status) || error.status >= 500) {
    console.error({ code: error.code || "INTERNAL_ERROR", message: error.message, cause: error.cause?.message });
  }
  if (response.headersSent) return;
  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 600
    ? error.status
    : 500;
  response.status(status).json({
    message: status === 500 ? "Internal server error" : error.message,
  });
}
