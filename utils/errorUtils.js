export function renderError(res, statusCode, heading, message) {
  return res.status(statusCode).render("error", {
    pageTitle: `${heading} | Curio Cabinet`,
    statusCode,
    heading,
    message,
  });
}
