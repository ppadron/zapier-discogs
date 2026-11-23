const authentication = require('./authentication');
const { beforeRequest, afterResponse } = require('./lib/request');

const newCollectionItem = require('./triggers/new_collection_item');
const newWantlistItem = require('./triggers/new_wantlist_item');
const newOrder = require('./triggers/new_order');
const newInventoryListing = require('./triggers/new_inventory_listing');
const collectionFolder = require('./triggers/collection_folder');

const findRelease = require('./searches/find_release');
const findArtist = require('./searches/find_artist');
const findLabel = require('./searches/find_label');
const findCollectionItem = require('./searches/find_collection_item');
const findOrder = require('./searches/find_order');
const getPriceSuggestions = require('./searches/get_price_suggestions');

const addToCollection = require('./creates/add_to_collection');
const removeFromCollection = require('./creates/remove_from_collection');
const addToWantlist = require('./creates/add_to_wantlist');
const removeFromWantlist = require('./creates/remove_from_wantlist');
const createListing = require('./creates/create_listing');
const updateListing = require('./creates/update_listing');
const deleteListing = require('./creates/delete_listing');
const updateOrder = require('./creates/update_order');
const addOrderMessage = require('./creates/add_order_message');

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  authentication,

  beforeRequest: [beforeRequest],
  afterResponse: [afterResponse],

  triggers: {
    [newCollectionItem.key]: newCollectionItem,
    [newWantlistItem.key]: newWantlistItem,
    [newOrder.key]: newOrder,
    [newInventoryListing.key]: newInventoryListing,
    [collectionFolder.key]: collectionFolder,
  },

  searches: {
    [findRelease.key]: findRelease,
    [findArtist.key]: findArtist,
    [findLabel.key]: findLabel,
    [findCollectionItem.key]: findCollectionItem,
    [findOrder.key]: findOrder,
    [getPriceSuggestions.key]: getPriceSuggestions,
  },

  creates: {
    [addToCollection.key]: addToCollection,
    [removeFromCollection.key]: removeFromCollection,
    [addToWantlist.key]: addToWantlist,
    [removeFromWantlist.key]: removeFromWantlist,
    [createListing.key]: createListing,
    [updateListing.key]: updateListing,
    [deleteListing.key]: deleteListing,
    [updateOrder.key]: updateOrder,
    [addOrderMessage.key]: addOrderMessage,
  },
};
