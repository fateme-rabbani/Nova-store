# NOVA Store

A demo storefront built with Next.js App Router, React and TypeScript. Features include product search, category filters, price sorting, pagination, a persistent shopping cart, Persian/English support and light/dark themes. Styling uses Styled Components, with Lucide icons.

Time spent: approximately **13–15 hours**.

## Prerequisites

- Node.js 22 or 24 (Next.js requires at least Node.js 20.9)
- npm
- Internet access for installing dependencies and fetching API data

## Installation and development

From the project root:

```bash
npm install
```

Copy `.env.example` to `.env`:

```dotenv
NEXT_PUBLIC_API_BASE_URL=https://fakestoreapi.com
SITE_URL=http://localhost:3000
```

Set `SITE_URL` to the deployed site's absolute URL in production, without a trailing slash. Restart the development server after changing environment variables.

```bash
npm run dev
```

Open the URL printed in the terminal. The default language is Persian. Main routes are `/fa`, `/en`, `/fa/cart` and `/en/cart`. Product details are available at `/{locale}/products/{id}`.

## Build and checks

```bash
npm run build
npm run start
```

The production build is generated in `.next`. Run `start` after a successful build to serve it locally.

```bash
npm run lint
npx tsc --noEmit
```

These commands run ESLint and TypeScript checks. No automated test suite is currently configured.

## API limitations and implementation decisions

The project uses [FakeStoreAPI](https://fakestoreapi.com/), a mock API. Product creation, updates and deletion return simulated responses without persisting changes to its database.

| Topic | API behavior and implementation |
| --- | --- |
| Product data | Products are fetched from `GET /products`; detail pages use `GET /products/:id`. Product creation, editing and deletion are outside this storefront's scope. |
| Admin integration | Local changes made in NOVA Admin do not update this storefront. Both projects use the mock API, whose product mutations do not persist. Shared persistent data would require a backend and database. |
| Shopping cart | Cart operations use Zustand and browser `localStorage`; no requests are sent to the API's cart endpoints. Removing an item deletes it from the local cart, not from the product catalog. |
| Cart persistence | The cart survives refreshes in the same browser. It is not synchronized across devices or browsers and is lost when site storage is cleared. |
| Images | The API accepts an image URL and has no documented file upload endpoint. This storefront displays image URLs from product responses and has no upload form. Next.js currently permits remote images from `https://fakestoreapi.com/img/**`. |
| Search, filters and pagination | These run in the browser on the fetched product list, with up to six products per page. Search matches product titles without case sensitivity. Changing search, category or sorting resets the page to one. |
| Sorting | Products can be sorted by price in either direction. The initial order is price from low to high. |
| Languages | Interface text and category labels are translated. Product titles retain the text returned by the API. |
| Prices | No currency conversion is performed. Product cards show the API price with a translated currency label (Dollar in English and Toman in Persian). The cart displays raw numeric prices and calculated totals without a currency label. |
| Checkout | Order submission, payments and stock validation are not implemented. |

Category filter buttons are currently defined locally rather than populated from the API. The Accessories filter may have no matching products in the sample dataset. A category request helper exists but is not used by the current list UI.

## State management

Zustand manages two shared stores in `src/storage`:

- `catalog`: search text, selected category, sort order and page number. These values live in memory and reset on a browser refresh.
- `cart`: products and quantities, persisted under the `nova-cart` key in `localStorage`. Adding an existing product increases its quantity. Quantity cannot fall below one; a separate action removes the item. The entire cart can also be cleared.

Cart data is restored on the client. The cart page waits for hydration before leaving its loading state to avoid briefly displaying an empty cart before saved items appear.

Component-specific state, such as the mobile menu and loading indicators, uses React state. React Context manages the theme; it defaults to light and is not persisted. Language is represented by the locale-prefixed route and handled by `next-intl`.

## API communication and rendering

Services in `src/requests` use a shared Axios instance configured with `NEXT_PUBLIC_API_BASE_URL`. The configuration throws an error if the base URL is missing.

The `Products` Server Component fetches products and creates product card elements, then passes the data and cards to the client-side `ProductList`. Filtering, sorting and pagination run on the client. Adding items to the cart is handled by a separate Client Component. The cart itself is a Client Component because it uses shared interactive state and browser storage.

Product fetching uses Next.js `use cache` with the `minutes` cache profile to reduce repeated API requests. The home page uses `Suspense` for product loading, and the details route has a `loading.tsx` fallback. Product list request errors are passed to Next.js; there is no custom retry button. The single-product request returns `null` on failure, so both missing products and request failures show the not-found page. This `null` result can also be cached.

Styled Components uses a registry for server rendering and a shared theme provider for colors and global styles.

## Sitemap and robots

- `/sitemap.xml` lists localized home and product detail pages with their language alternatives.
- `/robots.txt` allows crawling of public pages and disallows the localized cart routes. Cart pages are excluded from the sitemap.
- Absolute URLs use `SITE_URL`, falling back to `http://localhost:3000` for development.
- Product detail URLs are generated from the product list. Other public pages must be added to `src/app/sitemap.ts`; routes are not discovered automatically.

## Page metadata

The layout provides a translated title and description. Home and product detail pages define canonical URLs; the home page also defines language alternatives. Product details show the image, title, description, price and an add-to-cart button. Ratings are shown on product cards. Cart pages use noindex metadata.

## Folder structure

| Path | Purpose |
| --- | --- |
| `src/app` | Locale-based pages and layout, sitemap and robots metadata routes |
| `src/components` | Product list, product cards, product detail styles and shopping cart |
| `src/shared` | Reusable UI, slider, header, footer, theme definitions and Styled Components registry |
| `src/storage` | Zustand catalog and cart stores |
| `src/context` | Theme context and provider |
| `src/api` | Shared Axios instance |
| `src/requests` | Product and category request functions |
| `src/utils` | Product filtering and pagination, locale routing and site URL configuration |
| `src/dictionary` | Persian and English interface translations |
| `src/types` | Product models, enums and TypeScript declarations |
| `src/assets` | Logos and banner images |
| `src/i18n.ts` | Locale message loading |
| `src/proxy.ts` | Locale routing middleware |
