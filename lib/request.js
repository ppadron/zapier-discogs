const packageJson = require('../package.json');
const { API_BASE } = require('./constants');

const USER_AGENT = `ZapierDiscogs/${packageJson.version} (+https://github.com/ppadron/zapier-discogs)`;

const beforeRequest = (request, z, bundle) => {
  request.headers = request.headers || {};
  request.headers['User-Agent'] = USER_AGENT;
  request.headers.Accept = 'application/vnd.discogs.v2.plaintext+json';

  if (bundle.authData && bundle.authData.access_token) {
    request.headers.Authorization = `Discogs token=${bundle.authData.access_token}`;
  }

  return request;
};

const afterResponse = (response, z) => {
  if (response.status === 429) {
    const retryAfter = response.getHeader('retry-after') || response.getHeader('Retry-After');
    throw new z.errors.Error(
      `Discogs rate limit exceeded${retryAfter ? ` (retry after ${retryAfter}s)` : ''}.`,
      'RateLimitError',
      response.status
    );
  }

  if (response.status >= 400) {
    const message =
      (response.data && (response.data.message || response.data.error)) ||
      response.content ||
      `Discogs API error (${response.status})`;
    throw new z.errors.Error(String(message), 'DiscogsApiError', response.status);
  }

  return response;
};

const apiUrl = (path) => `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;

module.exports = {
  USER_AGENT,
  beforeRequest,
  afterResponse,
  apiUrl,
};
