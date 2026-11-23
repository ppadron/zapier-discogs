const API_BASE = 'https://api.discogs.com';

const MEDIA_CONDITIONS = [
  'Mint (M)',
  'Near Mint (NM or M-)',
  'Very Good Plus (VG+)',
  'Very Good (VG)',
  'Good Plus (G+)',
  'Good (G)',
  'Fair (F)',
  'Poor (P)',
];

const SLEEVE_CONDITIONS = [
  ...MEDIA_CONDITIONS,
  'Generic',
  'Not Graded',
  'No Cover',
];

const LISTING_STATUSES_CREATE = ['For Sale', 'Draft'];

const LISTING_STATUSES_FILTER = [
  'All',
  'Deleted',
  'Draft',
  'Expired',
  'For Sale',
  'Sold',
  'Suspended',
  'Violation',
];

const ORDER_STATUSES = [
  'New Order',
  'Buyer Contacted',
  'Invoice Sent',
  'Payment Pending',
  'Payment Received',
  'In Progress',
  'Shipped',
  'Refund Sent',
  "Cancelled (Non-Paying Buyer)",
  "Cancelled (Item Unavailable)",
  "Cancelled (Per Buyer's Request)",
];

const TRACKING_CARRIERS = [
  'UPS',
  'USPS',
  'DHL',
  'Deutsche Post',
  'La Poste',
  'Royal Mail',
  'PostNL',
  'DHL Germany',
  'Other',
];

module.exports = {
  API_BASE,
  MEDIA_CONDITIONS,
  SLEEVE_CONDITIONS,
  LISTING_STATUSES_CREATE,
  LISTING_STATUSES_FILTER,
  ORDER_STATUSES,
  TRACKING_CARRIERS,
};
