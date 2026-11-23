const { apiUrl } = require('./request');
const { getUsername } = require('./identity');
const {
  MEDIA_CONDITIONS,
  SLEEVE_CONDITIONS,
  LISTING_STATUSES_CREATE,
  LISTING_STATUSES_FILTER,
  ORDER_STATUSES,
  TRACKING_CARRIERS,
} = require('./constants');

const choices = (values) => values.map((v) => ({ label: v, sample: v, value: v }));

const getCollectionFolders = async (z, bundle) => {
  const username = await getUsername(z, bundle);
  const response = await z.request({
    url: apiUrl(`/users/${encodeURIComponent(username)}/collection/folders`),
  });

  const folders = response.data.folders || [];
  return folders
    .filter((f) => f.id !== 0)
    .map((f) => ({
      id: f.id,
      name: `${f.name} (${f.count})`,
    }));
};

module.exports = {
  mediaConditionChoices: choices(MEDIA_CONDITIONS),
  sleeveConditionChoices: choices(SLEEVE_CONDITIONS),
  listingStatusCreateChoices: choices(LISTING_STATUSES_CREATE),
  listingStatusFilterChoices: choices(LISTING_STATUSES_FILTER),
  orderStatusChoices: choices(ORDER_STATUSES),
  trackingCarrierChoices: choices(TRACKING_CARRIERS),
  getCollectionFolders,
};
