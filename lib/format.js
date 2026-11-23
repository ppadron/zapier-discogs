const artistNames = (artists) => {
  if (!Array.isArray(artists) || artists.length === 0) {
    return '';
  }
  return artists.map((a) => a.name).filter(Boolean).join(', ');
};

const formatNames = (formats) => {
  if (!Array.isArray(formats) || formats.length === 0) {
    return '';
  }
  return formats
    .map((f) => {
      const parts = [f.name];
      if (Array.isArray(f.descriptions) && f.descriptions.length) {
        parts.push(f.descriptions.join(', '));
      }
      return parts.filter(Boolean).join(' — ');
    })
    .join('; ');
};

const flattenBasicInformation = (basic = {}) => ({
  release_id: basic.id,
  title: basic.title,
  year: basic.year,
  thumb: basic.thumb,
  cover_image: basic.cover_image,
  artists: artistNames(basic.artists),
  labels: Array.isArray(basic.labels)
    ? basic.labels.map((l) => l.name).filter(Boolean).join(', ')
    : '',
  catno: Array.isArray(basic.labels)
    ? basic.labels.map((l) => l.catno).filter(Boolean).join(', ')
    : '',
  formats: formatNames(basic.formats),
  genres: Array.isArray(basic.genres) ? basic.genres.join(', ') : '',
  styles: Array.isArray(basic.styles) ? basic.styles.join(', ') : '',
  resource_url: basic.resource_url,
});

const flattenCollectionItem = (item) => {
  const basic = flattenBasicInformation(item.basic_information || {});
  return {
    id: String(item.instance_id || item.id),
    instance_id: item.instance_id,
    release_id: item.id,
    folder_id: item.folder_id,
    rating: item.rating,
    date_added: item.date_added,
    ...basic,
  };
};

const flattenWantlistItem = (item) => {
  const basic = flattenBasicInformation(item.basic_information || {});
  return {
    id: String(item.id),
    release_id: item.id,
    rating: item.rating,
    notes: item.notes,
    date_added: item.date_added,
    ...basic,
  };
};

const flattenSearchResult = (item) => ({
  id: String(item.id),
  type: item.type,
  title: item.title,
  year: item.year,
  thumb: item.thumb,
  cover_image: item.cover_image,
  catno: item.catno,
  format: Array.isArray(item.format) ? item.format.join(', ') : item.format,
  genre: Array.isArray(item.genre) ? item.genre.join(', ') : item.genre,
  style: Array.isArray(item.style) ? item.style.join(', ') : item.style,
  label: Array.isArray(item.label) ? item.label.join(', ') : item.label,
  country: item.country,
  barcode: Array.isArray(item.barcode) ? item.barcode.join(', ') : item.barcode,
  resource_url: item.resource_url,
  uri: item.uri,
});

const flattenRelease = (release) => ({
  id: String(release.id),
  title: release.title,
  year: release.year,
  country: release.country,
  notes: release.notes,
  thumb: release.thumb,
  artists: artistNames(release.artists),
  labels: Array.isArray(release.labels)
    ? release.labels.map((l) => `${l.name}${l.catno ? ` (${l.catno})` : ''}`).join(', ')
    : '',
  formats: formatNames(release.formats),
  genres: Array.isArray(release.genres) ? release.genres.join(', ') : '',
  styles: Array.isArray(release.styles) ? release.styles.join(', ') : '',
  uri: release.uri,
  resource_url: release.resource_url,
  num_for_sale: release.num_for_sale,
  lowest_price: release.lowest_price,
});

const flattenArtist = (artist) => ({
  id: String(artist.id),
  name: artist.name,
  realname: artist.realname,
  profile: artist.profile,
  uri: artist.uri,
  resource_url: artist.resource_url,
  thumb: Array.isArray(artist.images) && artist.images[0] ? artist.images[0].uri : '',
});

const flattenLabel = (label) => ({
  id: String(label.id),
  name: label.name,
  profile: label.profile,
  contact_info: label.contact_info,
  uri: label.uri,
  resource_url: label.resource_url,
  thumb: Array.isArray(label.images) && label.images[0] ? label.images[0].uri : '',
});

const flattenOrder = (order) => ({
  id: String(order.id),
  status: order.status,
  created: order.created,
  last_activity: order.last_activity,
  shipping_amount: order.shipping && order.shipping.value,
  shipping_currency: order.shipping && order.shipping.currency,
  total_amount: order.total && order.total.value,
  total_currency: order.total && order.total.currency,
  fee_amount: order.fee && order.fee.value,
  fee_currency: order.fee && order.fee.currency,
  buyer_id: order.buyer && order.buyer.id,
  buyer_username: order.buyer && order.buyer.username,
  seller_id: order.seller && order.seller.id,
  seller_username: order.seller && order.seller.username,
  items_count: Array.isArray(order.items) ? order.items.length : 0,
  items_summary: Array.isArray(order.items)
    ? order.items
        .map((i) => {
          const release = i.release || {};
          return `${release.description || release.title || 'item'} x${i.quantity || 1}`;
        })
        .join('; ')
    : '',
  uri: order.uri,
  resource_url: order.resource_url,
  next_status: Array.isArray(order.next_status) ? order.next_status.join(', ') : '',
});

const flattenListing = (listing) => {
  const release = listing.release || {};
  return {
    id: String(listing.id),
    status: listing.status,
    condition: listing.condition,
    sleeve_condition: listing.sleeve_condition,
    price_amount: listing.price && listing.price.value,
    price_currency: listing.price && listing.price.currency,
    comments: listing.comments,
    allow_offers: listing.allow_offers,
    ships_from: listing.ships_from,
    posted: listing.posted,
    uri: listing.uri,
    resource_url: listing.resource_url,
    external_id: listing.external_id,
    location: listing.location,
    weight: listing.weight,
    format_quantity: listing.format_quantity,
    quantity: listing.quantity,
    release_id: release.id,
    release_title: release.title,
    release_description: release.description,
    artist: release.artist,
    label: release.label,
    catno: release.catalog_number || release.catno,
    year: release.year,
    format: release.format,
    thumb: release.thumbnail || release.thumb,
  };
};

module.exports = {
  artistNames,
  formatNames,
  flattenBasicInformation,
  flattenCollectionItem,
  flattenWantlistItem,
  flattenSearchResult,
  flattenRelease,
  flattenArtist,
  flattenLabel,
  flattenOrder,
  flattenListing,
};
