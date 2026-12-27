# Zapier Discogs (Private)

Private Zapier Platform integration for [Discogs](https://www.discogs.com/). Covers collector, marketplace seller, and catalog workflows. Auth uses a Discogs **personal access token**.

This app is meant to stay private (not listed in the Zapier App Directory).

**Disclaimer:** This project is not affiliated with, endorsed by, or supported by Discogs. Discogs is a trademark of its respective owner. Use of the Discogs API is subject to Discogs’ own terms and developer policies.

## Features

### Triggers

| Trigger | Description |
| --- | --- |
| New Collection Item | New release in your collection |
| New Wantlist Item | New release on your wantlist |
| New Order | New Marketplace order |
| New Inventory Listing | New inventory listing |

### Searches

| Search | Description |
| --- | --- |
| Find Release | By ID or catalog search |
| Find Artist | By ID or name |
| Find Label | By ID or name |
| Find Collection Item | Instances of a release in your collection |
| Find Order | Marketplace order by ID |
| Get Price Suggestions | Suggested prices by condition |

### Actions

| Action | Description |
| --- | --- |
| Add / Remove Collection | Manage collection instances |
| Add / Remove Wantlist | Manage wantlist entries |
| Create / Update / Delete Listing | Manage inventory |
| Update Order | Status, shipping, tracking |
| Add Order Message | Message buyer (optional status change) |

## Prerequisites

- Node.js 18+
- A [Zapier](https://zapier.com/) account
- A Discogs personal access token from [Developer Settings](https://www.discogs.com/settings/developers)

## Local setup

```bash
npm install
```

Optional: put your token in `.env` for live tests / invoke:

```bash
access_token=YOUR_DISCOGS_TOKEN
# or
DISCOGS_ACCESS_TOKEN=YOUR_DISCOGS_TOKEN
```

```bash
npm test
npm run validate
```

## Deploy (private)

Requires a Zapier developer login (creates `~/.zapierrc`; never commit it).

```bash
npx zapier-platform login
npx zapier-platform register "Discogs"   # once per repo; writes .zapierapprc
npx zapier-platform push
```

After `push`, open the Zap editor — the private app appears under your apps. Smoke-test by connecting with your Discogs token and running a Find Release search. Invite collaborators from the [Zapier Developer Platform](https://developer.zapier.com/) if needed. Do **not** submit for public directory review unless you intentionally want that later.

Local checks without Zapier network style checks:

```bash
npm test
npm run validate
```

## Connect in Zapier

1. Create a Zap and choose this private Discogs app.
2. When prompted, paste your Discogs personal access token.
3. Connection label shows your Discogs username after a successful identity check.

## Notes

- Every Discogs request sends a dedicated `User-Agent` and `Authorization: Discogs token=...`.
- Discogs has no webhooks; triggers poll the API.
- Private Zapier apps inherit rate limits from the **integration owner's** Zapier plan, in addition to Discogs API limits.
- Username for collector/inventory paths is resolved via `GET /oauth/identity`.

## Versioning

Bump `version` in `package.json`, then `npx zapier-platform push` to publish a new private version.

## License

MIT. See [LICENSE](LICENSE). Use of the Discogs API remains subject to Discogs’ own terms.
