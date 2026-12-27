const assert = require('assert');
const {
  flattenCollectionItem,
  flattenWantlistItem,
  flattenSearchResult,
  flattenOrder,
  flattenListing,
  flattenRelease,
  artistNames,
} = require('../lib/format');

describe('format helpers', () => {
  it('joins artist names', () => {
    assert.strictEqual(
      artistNames([{ name: 'Nirvana' }, { name: 'Foo Fighters' }]),
      'Nirvana, Foo Fighters'
    );
  });

  it('flattens collection items with stable id', () => {
    const result = flattenCollectionItem({
      id: 249504,
      instance_id: 99,
      folder_id: 1,
      rating: 5,
      date_added: '2024-01-01T00:00:00-08:00',
      basic_information: {
        id: 249504,
        title: 'Nevermind',
        year: 1991,
        artists: [{ name: 'Nirvana' }],
        labels: [{ name: 'DGC', catno: 'DGCD-24425' }],
        formats: [{ name: 'CD', descriptions: ['Album'] }],
        genres: ['Rock'],
        styles: ['Grunge'],
        resource_url: 'https://api.discogs.com/releases/249504',
      },
    });

    assert.strictEqual(result.id, '99');
    assert.strictEqual(result.release_id, 249504);
    assert.strictEqual(result.title, 'Nevermind');
    assert.strictEqual(result.artists, 'Nirvana');
    assert.strictEqual(result.catno, 'DGCD-24425');
    assert.strictEqual(result.formats, 'CD — Album');
  });

  it('flattens wantlist items', () => {
    const result = flattenWantlistItem({
      id: 249504,
      rating: 0,
      notes: 'NM preferred',
      date_added: '2026-12-27T12:00:00-08:00',
      basic_information: {
        id: 249504,
        title: 'Nevermind',
        artists: [{ name: 'Nirvana' }],
      },
    });

    assert.strictEqual(result.id, '249504');
    assert.strictEqual(result.notes, 'NM preferred');
    assert.strictEqual(result.artists, 'Nirvana');
    assert.strictEqual(result.date_added, '2026-12-27T12:00:00-08:00');
  });

  it('flattens search results', () => {
    const result = flattenSearchResult({
      id: 249504,
      type: 'release',
      title: 'Nirvana - Nevermind',
      year: '1991',
      format: ['CD', 'Album'],
      genre: ['Rock'],
      style: ['Grunge'],
      label: ['DGC'],
      catno: 'DGCD-24425',
      resource_url: 'https://api.discogs.com/releases/249504',
    });

    assert.strictEqual(result.id, '249504');
    assert.strictEqual(result.format, 'CD, Album');
    assert.strictEqual(result.genre, 'Rock');
  });

  it('flattens orders', () => {
    const result = flattenOrder({
      id: '1-1',
      status: 'New Order',
      created: '2024-01-01T00:00:00-08:00',
      shipping: { value: 5, currency: 'USD' },
      total: { value: 30, currency: 'USD' },
      fee: { value: 3, currency: 'USD' },
      buyer: { id: 10, username: 'buyer' },
      seller: { id: 20, username: 'seller' },
      items: [{ quantity: 1, release: { description: 'Nevermind' } }],
      next_status: ['Buyer Contacted', 'Invoice Sent'],
      uri: 'https://www.discogs.com/sell/order/1-1',
      resource_url: 'https://api.discogs.com/marketplace/orders/1-1',
    });

    assert.strictEqual(result.id, '1-1');
    assert.strictEqual(result.buyer_username, 'buyer');
    assert.strictEqual(result.total_amount, 30);
    assert.strictEqual(result.items_summary, 'Nevermind x1');
    assert.strictEqual(result.next_status, 'Buyer Contacted, Invoice Sent');
  });

  it('flattens listings', () => {
    const result = flattenListing({
      id: 41578241,
      status: 'For Sale',
      condition: 'Mint (M)',
      sleeve_condition: 'Near Mint (NM or M-)',
      price: { value: 25, currency: 'USD' },
      posted: '2024-01-01T00:00:00-08:00',
      release: {
        id: 249504,
        title: 'Nevermind',
        artist: 'Nirvana',
        label: 'DGC',
        year: 1991,
      },
    });

    assert.strictEqual(result.id, '41578241');
    assert.strictEqual(result.release_title, 'Nevermind');
    assert.strictEqual(result.price_amount, 25);
  });

  it('flattens full releases', () => {
    const result = flattenRelease({
      id: 249504,
      title: 'Nevermind',
      year: 1991,
      country: 'US',
      artists: [{ name: 'Nirvana' }],
      labels: [{ name: 'DGC', catno: 'DGCD-24425' }],
      formats: [{ name: 'CD', descriptions: ['Album'] }],
      genres: ['Rock'],
      styles: ['Grunge'],
      uri: 'https://www.discogs.com/release/249504',
      resource_url: 'https://api.discogs.com/releases/249504',
    });

    assert.strictEqual(result.id, '249504');
    assert.strictEqual(result.labels, 'DGC (DGCD-24425)');
  });
});
