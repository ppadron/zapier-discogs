const { apiUrl } = require('./lib/request');

const testAuth = async (z, bundle) => {
  const response = await z.request({
    url: apiUrl('/oauth/identity'),
  });
  return response.data;
};

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'access_token',
      label: 'Personal Access Token',
      type: 'string',
      required: true,
      helpText:
        'Generate a token at [Discogs Developer Settings](https://www.discogs.com/settings/developers). Keep it private — it authenticates as your account.',
    },
  ],
  test: testAuth,
  connectionLabel: '{{json.username}}',
};
