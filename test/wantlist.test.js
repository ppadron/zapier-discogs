const assert = require('assert');
const {
  looksNewestFirst,
  sortByDateAddedDesc,
  fetchRecentWantlistItems,
} = require('../lib/wantlist');

const want = (id, dateAdded) => ({
  id,
  rating: 0,
  notes: '',
  date_added: dateAdded,
  basic_information: {
    id,
    title: `Release ${id}`,
    artists: [{ name: 'Artist' }],
  },
});

describe('wantlist polling helpers', () => {
  it('sorts items newest first by date_added', () => {
    const sorted = sortByDateAddedDesc([
      { id: '1', date_added: '2022-01-01T00:00:00-08:00' },
      { id: '2', date_added: '2026-12-27T00:00:00-08:00' },
      { id: '3', date_added: '2024-06-01T00:00:00-08:00' },
    ]);

    assert.deepStrictEqual(
      sorted.map((item) => item.id),
      ['2', '3', '1']
    );
  });

  it('detects whether a page is newest first', () => {
    assert.strictEqual(
      looksNewestFirst([
        { date_added: '2026-01-02T00:00:00-08:00' },
        { date_added: '2026-01-01T00:00:00-08:00' },
      ]),
      true
    );
    assert.strictEqual(
      looksNewestFirst([
        { date_added: '2020-01-01T00:00:00-08:00' },
        { date_added: '2026-01-01T00:00:00-08:00' },
      ]),
      false
    );
  });

  it('requests Discogs wantlist sorted by added desc', async () => {
    const calls = [];
    const z = {
      request: async (opts) => {
        calls.push(opts);
        return {
          data: {
            pagination: { pages: 1, page: 1 },
            wants: [
              want(2, '2026-12-27T12:00:00-08:00'),
              want(1, '2024-01-01T12:00:00-08:00'),
            ],
          },
        };
      },
    };

    const items = await fetchRecentWantlistItems(z, 'example');

    assert.strictEqual(calls.length, 1);
    assert.strictEqual(calls[0].params.sort, 'added');
    assert.strictEqual(calls[0].params.sort_order, 'desc');
    assert.strictEqual(calls[0].params.page, 1);
    assert.strictEqual(calls[0].params.per_page, 100);
    assert.deepStrictEqual(
      items.map((item) => item.id),
      ['2', '1']
    );
  });

  it('falls back to the last page when the first page is oldest first', async () => {
    const calls = [];
    const z = {
      request: async (opts) => {
        calls.push(opts);
        if (opts.params.page === 1) {
          return {
            data: {
              pagination: { pages: 3, page: 1 },
              wants: [
                want(1, '2018-01-01T00:00:00-08:00'),
                want(2, '2019-01-01T00:00:00-08:00'),
              ],
            },
          };
        }
        return {
          data: {
            pagination: { pages: 3, page: 3 },
            wants: [
              want(3, '2025-01-01T00:00:00-08:00'),
              want(4, '2026-12-27T00:00:00-08:00'),
            ],
          },
        };
      },
    };

    const items = await fetchRecentWantlistItems(z, 'example');

    assert.strictEqual(calls.length, 2);
    assert.strictEqual(calls[1].params.page, 3);
    assert.deepStrictEqual(
      items.map((item) => item.id),
      ['4', '3']
    );
  });
});
