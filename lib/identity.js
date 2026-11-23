const { apiUrl } = require('./request');

/**
 * Resolve the authenticated Discogs username.
 * Prefers authData.username when present; otherwise calls /oauth/identity.
 */
const getUsername = async (z, bundle) => {
  if (bundle.authData && bundle.authData.username) {
    return bundle.authData.username;
  }

  const response = await z.request({
    url: apiUrl('/oauth/identity'),
  });

  return response.data.username;
};

module.exports = {
  getUsername,
};
