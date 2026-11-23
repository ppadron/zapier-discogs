const assert = require('assert');
const App = require('../index');
const { beforeRequest } = require('../lib/request');

describe('app definition', () => {
  it('exports version and platformVersion', () => {
    assert.ok(App.version);
    assert.ok(App.platformVersion);
  });

  it('registers authentication, triggers, searches, and creates', () => {
    assert.strictEqual(App.authentication.type, 'custom');
    assert.ok(App.triggers.new_collection_item);
    assert.ok(App.triggers.new_wantlist_item);
    assert.ok(App.triggers.new_order);
    assert.ok(App.triggers.new_inventory_listing);
    assert.ok(App.triggers.collection_folder);
    assert.ok(App.searches.find_release);
    assert.ok(App.searches.find_artist);
    assert.ok(App.searches.find_label);
    assert.ok(App.searches.find_collection_item);
    assert.ok(App.searches.find_order);
    assert.ok(App.searches.get_price_suggestions);
    assert.ok(App.creates.add_to_collection);
    assert.ok(App.creates.remove_from_collection);
    assert.ok(App.creates.add_to_wantlist);
    assert.ok(App.creates.remove_from_wantlist);
    assert.ok(App.creates.create_listing);
    assert.ok(App.creates.update_listing);
    assert.ok(App.creates.delete_listing);
    assert.ok(App.creates.update_order);
    assert.ok(App.creates.add_order_message);
  });

  it('adds Discogs auth and User-Agent headers in beforeRequest', () => {
    const request = beforeRequest(
      { headers: {} },
      {},
      { authData: { access_token: 'test-token' } }
    );

    assert.strictEqual(request.headers.Authorization, 'Discogs token=test-token');
    assert.match(request.headers['User-Agent'], /^ZapierDiscogs\//);
    assert.strictEqual(
      request.headers.Accept,
      'application/vnd.discogs.v2.plaintext+json'
    );
  });
});
