// Catch-all: runs when no route has answered the request.
function notFound(req, res) {
  res.status(404).render('404', {
    title: 'Page not found | Kith',
    heading: 'Page not found',
    message: 'The page you are looking for does not exist or has moved.',
  });
}

// Express knows this is an error handler because it has four parameters.
// Express 5 also sends errors from async routes here.
function errorHandler(err, req, res, next) {
  // A badly encoded address such as /products/%ZZ is just an unknown URL.
  if (err instanceof URIError) return notFound(req, res);

  console.error(err); // full details stay on the server
  if (res.headersSent) return next(err);
  res.status(500).render('500', { title: 'Something went wrong | Kith' });
}

module.exports = { notFound, errorHandler };
