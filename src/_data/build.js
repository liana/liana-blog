// Build stamp for cache-busting. The host caches CSS and JS for 30 days, so every
// asset link carries ?v=<build time> and browsers fetch the new file after each deploy.
module.exports = { version: Date.now() };
