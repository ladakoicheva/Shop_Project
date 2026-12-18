# Shop Project

> Product catalogs, shopping carts, and customer support in one application.

Shop Project is a single-page e-commerce application built with React and Firebase. Users can manage their own products, browse catalogs, add items to a cart, and contact support.

> **Learning project.** Placing an order saves it to purchase history; it does not process real payments or deliveries.

## Features

- **Accounts:** sign up and sign in with email and password.
- **Catalog:** add, edit, and delete products; upload images; search, filter, and sort products.
- **Store settings:** customize the store name, currency, and product card appearance.
- **Cart:** change item quantities and keep the cart in the browser.
- **Currencies:** display and sort prices in the selected UAH or USD currency.
- **History:** save orders, view details, archive orders, and repeat a purchase.
- **Favorites and support:** save favorite products and chat with an administrator, including image attachments.

## How it works

```text
Sign in → product catalog → cart → save order → history
                 │            │         │
             Firestore   Redux + browser  Firestore
                 │
             Firebase Storage — images
```

The browser connects directly to Firebase; this repository does not contain a separate server. Firestore subscriptions deliver updates to products, settings, and chat messages.

Product prices are stored in their original currency. UAH and USD rates are fetched from [ExchangeRate-API](https://open.er-api.com/) and used to display prices and calculate the cart total. Each order stores its total and currency, and purchase totals are tracked separately by currency.

## Tech stack

| Area | Tools |
|---|---|
| Client | React 19, TypeScript, React Router, CSS Modules, Material UI |
| State | Redux Toolkit, React Redux, localStorage |
| Forms | Formik, Yup |
| Data and authentication | Firebase Authentication, Cloud Firestore, Firebase Storage |
| Tooling | Vite, TypeScript, Oxlint |
| Exchange rates | ExchangeRate-API |

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`, and npm.
- A Firebase project with a web app, Email/Password authentication, Firestore, and Storage enabled.
- Network access to Firebase and the exchange-rate service.

### 1. Configure Firebase

Create a `.env` file in the project root and fill in the web app configuration from the Firebase console:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

`VITE_FIREBASE_MEASUREMENT_ID` is optional. `.env` is excluded from Git. Variables prefixed with `VITE_` are exposed in the browser bundle, so do not put secret keys or administrator credentials in them.

Configure Firestore and Storage security rules for your project. The `isAdmin` field in the settings document controls which interface is shown; Firebase security rules must also enforce user permissions.

Registration creates default settings in `settings/{uid}` without overwriting an existing document. If saving the settings fails, the registration form offers a retry. Existing accounts without a settings document must be configured separately.

### 2. Install dependencies and start the app

```sh
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Routes

| Path | Description |
|---|---|
| `/products/:uid` | User's product catalog |
| `/products/:uid/product/:id` | Product details |
| `/add` | Add a product |
| `/basket` | Shopping cart |
| `/setting` | Store settings |
| `/history` | Purchase history |
| `/history/:id` | Order details |

For administrators, the root route opens the support dashboard.

## Data storage

| Firestore path | Contents |
|---|---|
| `settings/{uid}` | Store settings and administrator flag |
| `user/{uid}/products/{productId}` | Products |
| `user/{uid}/favorites/{ownerUid}` | Favorite products |
| `user/{uid}/history/{orderId}` | Purchase history |
| `user/{uid}` | Purchase totals in `totalsByCurrency` |
| `messages/{email}` | Support chat messages |

Images are stored in Firebase Storage. The cart is saved in browser `localStorage`.

## Testing and building

```sh
npm run lint     # run Oxlint
npm run build    # type-check and create a production build
npm run preview  # preview the production build locally
```

There is currently no dedicated automated test script.

## Project structure

```text
.
├── public/                 # static assets
├── src/
│   ├── Components/         # shared components and forms
│   ├── Pages/              # catalog, cart, history, and support pages
│   ├── redux/              # application state
│   ├── services/firebase/  # authentication, data access, and subscriptions
│   ├── utils/              # currency conversion and other utilities
│   └── App.tsx             # application routes
├── types/                  # shared data types
└── package.json            # dependencies and scripts
```

## Known limitations

- Real payment and delivery integrations are not included.
- Currency conversion requires access to the exchange-rate service. If a required rate is unavailable, checkout is disabled for a cart containing products in another currency.
- Older orders may not have a saved total currency. These totals are displayed as UAH; if they previously included other currencies, the amounts may be inaccurate.
- Firebase and its security rules must be configured separately before deployment.
