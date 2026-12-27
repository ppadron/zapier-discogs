const { apiUrl } = require('./request');
const { flattenWantlistItem } = require('./format');

const PER_PAGE = 100;

const dateValue = (item) => String((item && item.date_added) || '');

const sortByDateAddedDesc = (items) =>
  [...items].sort((a, b) => dateValue(b).localeCompare(dateValue(a)));

const looksNewestFirst = (items) => {
  const dated = items.filter((item) => dateValue(item));
  if (dated.length < 2) {
    return true;
  }
  return dateValue(dated[0]) >= dateValue(dated[dated.length - 1]);
};

const fetchWantlistPage = async (z, username, page, extraParams = {}) => {
  const response = await z.request({
    url: apiUrl(`/users/${encodeURIComponent(username)}/wants`),
    params: {
      per_page: PER_PAGE,
      page,
      ...extraParams,
    },
  });

  return {
    items: (response.data.wants || []).map(flattenWantlistItem),
    pages: (response.data.pagination && response.data.pagination.pages) || 1,
  };
};

/**
 * Poll the newest wantlist items for Zapier.
 * Discogs paginates at 100 items; Zapier only reads the first page, so this
 * must return reverse-chronological results rather than the whole wantlist.
 */
const fetchRecentWantlistItems = async (z, username) => {
  const newestFirstParams = { sort: 'added', sort_order: 'desc' };
  const firstPage = await fetchWantlistPage(z, username, 1, newestFirstParams);

  let items = firstPage.items;

  // If Discogs ignores sort and returns oldest-first, the newest items live
  // on the last page. Fetch that page only; do not walk the whole wantlist.
  if (!looksNewestFirst(items) && firstPage.pages > 1) {
    const lastPage = await fetchWantlistPage(
      z,
      username,
      firstPage.pages,
      newestFirstParams
    );
    items = lastPage.items;
  }

  return sortByDateAddedDesc(items);
};

module.exports = {
  PER_PAGE,
  sortByDateAddedDesc,
  looksNewestFirst,
  fetchRecentWantlistItems,
};
