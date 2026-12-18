<p align="center">
  <a href="https://www.zaltrack.dev"><img src="images/banner.png" alt="Zalando Price History API by ZalTrack" width="100%"></a>
</p>

# Zalando Price History API

[![Get API key](https://img.shields.io/badge/ZalTrack-Get%20an%20API%20key-111827)](https://www.zaltrack.dev/signup) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.zaltrack.dev/docs) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **ZalTrack Zalando Price History API** returns every price ZalTrack read for a Zalando article reference on a store over a period, oldest first, with the lowest, highest and average of those prices.

- **Price History of Any Article** — Every price ZalTrack read for an article reference on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices.
- **Price History of a Tracked Product** — The product's latest state and every price read of the period, oldest first.

Use it for price charts, "is this a good price?" features, deal scoring and fashion market research.

| Endpoint | Request | Cost |
|---|---|---|
| [Price History of Any Article](#price-history-of-any-article) | `GET /history` | Free |
| [Price History of a Tracked Product](#price-history-of-a-tracked-product) | `GET /products/{id}` | No credit |

## Table of contents

- [How it works](#how-it-works)
- [Price History of Any Article](#price-history-of-any-article)
- [Price History of a Tracked Product](#price-history-of-a-tracked-product)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why ZalTrack?](#why-zaltrack)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create a ZalTrack account](https://www.zaltrack.dev/signup)** and copy your API key from [your account](https://www.zaltrack.dev/app#api).
2. **Call `https://www.zaltrack.dev/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or let ZalTrack email you when a price moves.

```bash
export ZALTRACK_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Price History of Any Article

Every price ZalTrack read for an article reference on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A price the store gave in another currency than the marketplace's isn't part of it. A history of more than 5000 points is thinned evenly, keeping its first and last point. No credit is used and nothing is read from Zalando, so an article reference nobody tracked yet has an empty history; limited to 600 reads per hour. The free plan reads the last 30 days: history_limited says when the period asked for was cut.

`GET https://www.zaltrack.dev/api/v1/history` · **Free** · [API reference](https://www.zaltrack.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `article_id` | query | string | ✅ | Zalando article reference (NI112N022-A11) |
| `marketplace` | query | string (`de`, `fr`, `it`, `es`, `co.uk`, `nl`) | — | Zalando store, e.g. de for zalando.de |
| `days` | query | integer | — | History period in days. The free plan reads the last 30: history_days says which period was returned. |

### Python example

```python
import os

import requests

API_KEY = os.environ["ZALTRACK_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.zaltrack.dev/api/v1/history",
    headers=HEADERS,
    params={
        "article_id": "NI112N022-A11",
        "marketplace": "de",
        "days": "90",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type PriceHistoryOfAnyArticle = {
  article_id?: string;
  marketplace?: string;
  currency?: string;
  lowest_price?: number;
  highest_price?: number;
  average_price?: number;
  history_days?: number;
  history_limited?: boolean;
  history?: {
    price?: number;
    in_stock?: boolean;
    coupon?: string;
    seller?: string;
    checked_at?: string;
  }[];
};

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "days": "90",
});

const response = await fetch(`https://www.zaltrack.dev/api/v1/history?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as PriceHistoryOfAnyArticle;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "currency": "EUR",
  "lowest_price": 89.95,
  "highest_price": 119.95,
  "average_price": 103.28,
  "history_days": 90,
  "history_limited": false,
  "history": [
    {
      "price": 119.95,
      "in_stock": true,
      "coupon": null,
      "seller": "example",
      "checked_at": "2026-10-01T09:30:35.002Z"
    },
    {
      "price": 89.95,
      "in_stock": true,
      "coupon": null,
      "seller": "example",
      "checked_at": "2026-10-24T08:00:10.913Z"
    }
  ]
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `article_id` | string | Zalando article reference (NI112N022-A11) |
| `marketplace` | string | Zalando store |
| `currency` | string | ISO 4217 code of the marketplace |
| `lowest_price` | number | Lowest price of the period |
| `highest_price` | number | Highest price of the period |
| `average_price` | number | Average of the period's prices |
| `history_days` | integer | Days the history covers |
| `history_limited` | boolean | true when the period asked for was cut to the free plan's 30 days |
| `history[]` | object[] |  |
| `history[].price` | number | null when there was no offer |
| `history[].in_stock` | boolean | Whether it was in stock |
| `history[].coupon` | string | Coupon shown, if any |
| `history[].seller` | string | Seller of the offer shown (Buy Box) |
| `history[].checked_at` | string | When Zalando was read |

## Price History of a Tracked Product

The product's latest state and every price read of the period, oldest first. The history covers every read of this article reference on this marketplace, including those made before you added it, so a product added today can come with months of prices; created_at says when you added it. A price the store gave in another currency than the marketplace's isn't part of it. A history of more than 5000 points is thinned evenly, keeping its first and last point. The free plan reads the last 30 days: history_limited says when the period asked for was cut.

`GET https://www.zaltrack.dev/api/v1/products/{id}` · **No credit** · [API reference](https://www.zaltrack.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string | ✅ | product_id returned when the product was added |
| `days` | query | integer | — | History period in days. The free plan reads the last 30: history_days says which period was returned. |

### Python example

```python
import os

import requests

API_KEY = os.environ["ZALTRACK_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.zaltrack.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
    headers=HEADERS,
    params={
        "days": "90",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type PriceHistoryOfATrackedProduct = {
  product_id?: string;
  article_id?: string;
  marketplace?: string;
  url?: string;
  title?: string;
  image?: string;
  brand?: string;
  currency?: string;
  price?: number;
  first_price?: number;
  lowest_price?: number;
  highest_price?: number;
  in_stock?: boolean;
  stock?: string;
  coupon?: string;
  seller?: string;
  best_sellers_rank?: string;
  target_price?: number;
  alert_on_drop?: boolean;
  alerts_paused?: boolean;
  interval_minutes?: number;
  status?: string;
  pause_reason?: string;
  last_error?: string;
  found_on?: string[];
  [key: string]: unknown;
};

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "days": "90",
});

const response = await fetch(`https://www.zaltrack.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as PriceHistoryOfATrackedProduct;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "product_id": "8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "url": "https://www.zaltrack.dev/go/NI112N022-A11?m=de",
  "title": "Nike Sportswear Trainers",
  "image": "https://img01.ztat.net/article/spp-media-p1/0a1b2c3d4e5f/NI112N022-A11.jpg",
  "brand": "Nike Sportswear",
  "currency": "EUR",
  "price": 99.95,
  "first_price": 119.95,
  "lowest_price": 89.95,
  "highest_price": 119.95,
  "in_stock": true,
  "stock": "In stock",
  "coupon": null,
  "seller": "example",
  "best_sellers_rank": null,
  "target_price": 85,
  "alert_on_drop": true,
  "alerts_paused": false,
  "interval_minutes": 1440,
  "status": "active",
  "pause_reason": null,
  "last_error": null,
  "found_on": []
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `product_id` | string | Id of this watchlist entry |
| `article_id` | string | Zalando's article reference (NI112N022-A11): one article is one color, and every size of it shares that reference and its price |
| `marketplace` | string | Zalando store |
| `url` | string | Product page on Zalando |
| `title` | string | null until the first check |
| `image` | string | Main product image |
| `brand` | string | Brand shown by Zalando |
| `currency` | string | ISO code, e.g. USD, EUR, JPY |
| `price` | number | Latest price; null when there is no offer |
| `first_price` | number | Price at the first check. It starts over, like lowest_price and highest_price, if the price's currency changes. A price the store converted to another currency  |
| `lowest_price` | number | Lowest price seen |
| `highest_price` | number | Highest price seen |
| `in_stock` | boolean | null until the first check |
| `stock` | string | Zalando's availability text |
| `coupon` | string | Always null: Zalando pages show no coupons |
| `seller` | string | Seller of the offer shown (Buy Box) |
| `best_sellers_rank` | string | Always null: Zalando has no Best Sellers Rank |
| `target_price` | number | Alert threshold |
| `alert_on_drop` | boolean | Email when the price drops or the product is back in stock (on the free plan, for the first 5 products with an alert) |
| `alerts_paused` | boolean | true when the product has an alert set (alert_on_drop or target_price) but no email goes: past the free plan's 5 products with an alert. A plan or a credit pack |
| `interval_minutes` | integer | Minutes between two checks |
| `status` | string | Paused products aren't checked |
| `pause_reason` | string | Who paused it: user (you, resumed with paused: false) or team (our team: only we resume it, write to us; paused: false answers paused_by_team). null while activ |
| `last_error` | string | Why the last check didn't go through, if it didn't |
| `found_on` | string[] | Always empty: there is no other marketplace to find it on |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `ZALTRACK_API_KEY`.

| Language | `article-history` | `tracked-history` |
|---|---|---|
| cURL (Bash) | [article_history.sh](examples/curl/article_history.sh) | [tracked_history.sh](examples/curl/tracked_history.sh) |
| PHP | [article_history.php](examples/php/article_history.php) | [tracked_history.php](examples/php/tracked_history.php) |
| C# | [ArticleHistory.cs](examples/csharp/ArticleHistory.cs) | [TrackedHistory.cs](examples/csharp/TrackedHistory.cs) |
| Go | [article_history.go](examples/go/article_history.go) | [tracked_history.go](examples/go/tracked_history.go) |
| Java | [ArticleHistoryExample.java](examples/java/ArticleHistoryExample.java) | [TrackedHistoryExample.java](examples/java/TrackedHistoryExample.java) |
| Ruby | [article_history.rb](examples/ruby/article_history.rb) | [tracked_history.rb](examples/ruby/tracked_history.rb) |
| Node.js | [article_history.mjs](examples/nodejs/article_history.mjs) | [tracked_history.mjs](examples/nodejs/tracked_history.mjs) |

## Use cases

- **Price charts** — Plot a product's price over time in your app.
- **Deal scoring** — Compare today's price with the lowest and average of the period.
- **Market research** — Study how Zalando prices move across brands and sales.

## Why ZalTrack?

- **A watchlist that runs on its own** — each product is checked on schedule, from every 5 minutes to every 24 hours depending on the plan.
- **Price history for any article** — read every price ZalTrack has seen, free and without tracking the product.
- **Alerts by email** — price drops, target prices and products back in stock.
- **Pay for what you check** — each price check costs 1 credit (about 30 credits a month for a product checked daily) and failed checks are refunded. Free for 50 products.
- **Use it your way** — the same API key works with the REST API, the MCP server and the Chrome extension.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create a ZalTrack account](https://www.zaltrack.dev/signup), copy your API key from [your account](https://www.zaltrack.dev/app#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.zaltrack.dev/api/v1`. Keys start with `zal_`.

### How much does it cost?

`GET /history`: Free, `GET /products/{id}`: No credit. ZalTrack is free for 50 products; a product checked daily uses about 30 credits a month and failed checks are refunded. See [ZalTrack pricing](https://www.zaltrack.dev/pricing).

### Why is the history of my article empty?

`GET /history` reads nothing from Zalando, so an article nobody tracked yet has an empty history. Track it to start collecting prices.

### Is there a limit?

`GET /history` is free and limited to 600 reads per hour. The free plan reads the last 30 days. A history of more than 5000 points is thinned evenly, keeping its first and last point.

### Which Zalando stores are supported?

28: zalando.de (`de`), zalando.fr (`fr`), zalando.it (`it`), zalando.es (`es`), zalando.co.uk (`co.uk`), and `nl`, `be`, `at`, `ch`, `pl`, `se`, `dk`, `no`, `fi`, `ie`, `pt`, `cz`, `sk`, `hu`, `ro`, `si`, `hr`, `bg`, `gr`, `lt`, `lv`, `ee` and `lu`, each in its own currency.

### Where do I find the article reference?

It is the code at the end of a Zalando product link, like `NI112N022-A11`. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send the link.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use ZalTrack from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@zaltrack/sdk`](https://www.npmjs.com/package/@zaltrack/sdk) | `npm install @zaltrack/sdk` |
| Python | [`zaltrack`](https://pypi.org/project/zaltrack/) | `pip install zaltrack` |
| Go | [`zaltrack-go`](https://pkg.go.dev/github.com/zaltrackdev/zaltrack-go) | `go get github.com/zaltrackdev/zaltrack-go` |
| .NET | [`ZalTrack`](https://www.nuget.org/packages/ZalTrack) | `dotnet add package ZalTrack` |
| Ruby | [`zaltrack`](https://rubygems.org/gems/zaltrack) | `gem install zaltrack` |
| PHP | [`zaltrack/sdk`](https://packagist.org/packages/zaltrack/sdk) | `composer require zaltrack/sdk` |
| Java | [`zaltrack-java`](https://github.com/zaltrackdev/zaltrack-java) | build from source, see its README |
| CLI | [`@zaltrack/cli`](https://www.npmjs.com/package/@zaltrack/cli) | `npm install -g @zaltrack/cli` |
| MCP server | [`@zaltrack/mcp`](https://www.npmjs.com/package/@zaltrack/mcp) | `npx -y @zaltrack/mcp` |

## Related repositories

- [Zalando Price Tracker API](https://github.com/zaltrackdev/zalando-price-tracker-api)
- [Zalando Price Alerts API](https://github.com/zaltrackdev/zalando-price-alerts-api)
- [Zalando Search API](https://github.com/zaltrackdev/zalando-search-api)
- [All ZalTrack repositories](https://github.com/zaltrackdev)

## Support

- 📚 Read the [API reference](https://www.zaltrack.dev/docs).
- ✉️ Write to [contact@zaltrack.dev](mailto:contact@zaltrack.dev).
- 🔑 [Get your API key](https://www.zaltrack.dev/signup).

---

<p align="center">
  <a href="https://www.zaltrack.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="ZalTrack" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.zaltrack.dev">ZalTrack</a>. Examples are released under the MIT license.</sub>
</p>
