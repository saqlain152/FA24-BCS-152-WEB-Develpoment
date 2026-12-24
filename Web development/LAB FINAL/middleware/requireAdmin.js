// Lets the request continue only when the visitor has logged in as admin.
function requireAdmin(req, res, next) {
  if (!req.session.isAdmin) {
    req.flash('error', 'Please log in first');
    return res.redirect('/admin/login');
  }

  // Stops the browser from showing a saved admin page after logout (Back button).
  res.set('Cache-Control', 'no-store');
  next();
}

module.exports = requireAdmin;
