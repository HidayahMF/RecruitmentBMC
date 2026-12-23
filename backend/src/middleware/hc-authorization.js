export function requireHCAdmin(request, _response, next) {
  if (request.hcUser?.role !== "admin") {
    const error = new Error("Aksi ini hanya dapat dilakukan oleh Admin HC.");
    error.status = 403;
    error.code = "HC_ADMIN_REQUIRED";
    return next(error);
  }
  return next();
}
