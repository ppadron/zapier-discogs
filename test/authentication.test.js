const assert = require('assert');
const zapier = require('zapier-platform-core');

const App = require('../index');

const appTester = zapier.createAppTester(App);

describe('authentication', () => {
  it('requires an access_token field', () => {
    const fields = App.authentication.fields;
    assert.ok(fields.some((f) => f.key === 'access_token' && f.required));
  });

  it('labels connections with the Discogs username from the auth test', () => {
    assert.strictEqual(App.authentication.connectionLabel, '{{username}}');
  });

  it('tests identity when DISCOGS_ACCESS_TOKEN is set', async function () {
    zapier.tools.env.inject();
    const token = process.env.DISCOGS_ACCESS_TOKEN || process.env.access_token;
    if (!token) {
      this.skip();
    }

    const bundle = {
      authData: {
        access_token: token,
      },
    };

    const result = await appTester(App.authentication.test, bundle);
    assert.ok(result.username);
    assert.ok(result.id);
  });
});
