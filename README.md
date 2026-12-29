# Mark Bike

**Live demo:** https://mark-bike.vercel.app (sign-up required; payment is simulated, so do not enter real card details)

A full-stack bike shop web app for riders in Bangkok who care about the environment.
I designed it in Figma first, then built it with Next.js, Clerk, and PostgreSQL.

> **This is a learning project.** The shop, the prices, the orders, and the payment form are not real.
> Please do not type a real card number into the payment page.

- **Design:** [Mark Bike Wireframe V1 on Figma](https://www.figma.com/design/gSZbhzE2Jc4Euux9GNnQfy/Mark-Bike-Wireframe-V1?node-id=6-17)
- **Author:** [PhuwanaiMark24](https://github.com/PhuwanaiMark24)

## Contents

- [What you can do in the app](#what-you-can-do-in-the-app)
- [From Figma to code](#from-figma-to-code)
- [Tech stack](#tech-stack)
- [How it works](#how-it-works)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Pages](#pages)
- [API routes](#api-routes)
- [Database](#database)
- [Known limits](#known-limits)
- [Next steps](#next-steps)
- [Credits](#credits)

## What you can do in the app

- **Sign up and sign in.** Clerk handles accounts. You need to sign in to see the shop.
- **Read cycling news.** The home page has a carousel of news about bikes and green transport, with links to the sources.
- **Browse bikes.** Search by name, open a bike, and read its full specs.
- **Use a cart.** Change the quantity, remove a bike, or clear everything. The cart is saved to your account, so it is still there after you sign out.
- **Place a demo order.** You must accept the terms before you can buy. After the demo payment you get a sample tracking number.
- **See your orders.** Open your profile menu and choose **My Orders**.
- **Check the eco impact.** The Eco Impact Counter shows CO₂, fuel, distance, trees, and money saved. The community numbers are sample data.
- **Calculate your own impact.** After your first order, the Personal Calculator opens. Enter your distance, riding days, and the vehicle you replaced. Your saved result is added to the counter.
- **Explore the Circular Program.** Six sample programs, such as bike trade-in, parts repair, and battery recycling.

## From Figma to code

The project started as a design, not as code.

### 1. The brief

The target customer is **Stephen**. He is in his mid-40s, lives in Bangkok, knows bikes well, and cares a lot about the environment and waste.

### 2. The design process

| Step | What I made |
|---|---|
| 1 | Project brief and target customer |
| 2 | Task flow for buying a product |
| 3 | Low-fidelity mobile wireframes |
| 4 | Moodboard, color palette, type styles, and layout grid |
| 5 | First high-fidelity screens |
| 6 | Reusable components: navbar, buttons, switch, newsletter card, and logo |
| 7 | Full desktop and mobile screens |
| 8 | Clickable prototype |

The task flow was the base for the whole app:

```mermaid
flowchart LR
    A[Home page] --> B[Product features] --> C[Checkout] --> D[Confirmation]
```

### 3. What changed when I built it

The final app is not an exact copy of the design. Some ideas changed once I started writing code.

| Part | In Figma | In the app |
|---|---|---|
| First page | Home page | Sign-in page, then the home page |
| Home page | Large welcome banner | News carousel |
| Checkout | Straight to payment | Order summary with quantities, then payment |
| After payment | Delivery map | Confirmation card with a tracking number |
| Eco Impact Counter | A link on the home page | A full page with a personal calculator |
| Circular Program | A link on the home page | A full page with six programs |
| Mobile | Full set of screens | Not finished yet |

The colors from the Figma palette are saved as design tokens in `src/app/globals.css`:

| Token | Color | Used for |
|---|---|---|
| `mb-primary-900` | `#2d5a27` | Main green, header |
| `mb-secondary-900` | `#6a9266` | Checkout and payment buttons |
| `mb-accent-900` | `#c16b5a` | Labels and highlights |

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui (Base UI) |
| Icons | Lucide, React Icons |
| Sign-in | Clerk |
| Database | PostgreSQL on Neon |
| Database access | Drizzle ORM, Drizzle Kit |
| Design | Figma |

## How it works

### Buying a bike

```mermaid
flowchart TD
    A[Sign in] --> B[Choose a bike]
    B --> C[Accept the terms]
    C --> D[Bike is saved to the cart]
    D --> E[Check the order summary]
    E --> F[Fill in the demo payment form]
    F --> G[Server creates the order]
    G --> H[Cart is cleared]
    H --> I[Tracking number is shown]
```

### Keeping data safe

- **The user ID always comes from Clerk on the server.** It is never taken from the browser, so one user cannot read or change another user's data.
- **The server works out the order total.** It uses its own bike prices and ignores any price sent by the browser.
- **The cart API checks its input.** The bike must exist and the quantity must be at least 1.
- **Card details are never sent.** The payment form keeps them in the browser page only, and they are not saved.

## Getting started

### What you need

- Node.js 20.9 or newer
- A free [Clerk](https://clerk.com) account
- A free [Neon](https://neon.tech) PostgreSQL database

### 1. Get the code

```bash
git clone https://github.com/PhuwanaiMark24/Mark-Bike.git
cd Mark-Bike
npm install
```

### 2. Add your keys

Create a file named `.env.local` in the main folder:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/mark-bike
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/mark-bike

DATABASE_URL=your_neon_connection_string
```

| Key | Where to find it |
|---|---|
| Clerk keys | Clerk Dashboard, on the API keys page |
| `DATABASE_URL` | Neon project, under the connection details |

Never share this file. Git already ignores it.

### 3. Create the database tables

```bash
npx drizzle-kit push
```

### 4. Start the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app for development |
| `npm run build` | Builds the app for production |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the code for problems |
| `npx drizzle-kit push` | Updates the database tables to match the schema |
| `npx drizzle-kit studio` | Opens a page to view the database |

## Project structure

```text
mark-bike/
├── public/figma/        Logos, backgrounds, and photos used in the design
├── src/
│   ├── app/
│   │   ├── (Landing)/   Sign-in page
│   │   ├── (Main)/      Home, bikes, cart, eco impact, circular program
│   │   ├── (Payment)/   Payment page
│   │   ├── (Company)/   Terms, privacy, and cookies
│   │   ├── api/         Cart, orders, and calculator APIs
│   │   └── globals.css  Colors and theme
│   ├── components/      UI parts, grouped by feature
│   ├── data/            Bikes, programs, terms, and calculator logic
│   ├── db/              Database connection and tables
│   ├── lib/             Small shared helpers
│   └── proxy.ts         Clerk setup for each request
├── drizzle.config.ts    Drizzle settings
└── next.config.ts       Next.js settings
```

Folders in brackets, such as `(Main)`, are route groups. They let pages share a layout without changing the URL.

## Pages

Every page except `/` needs you to be signed in.

| URL | Page |
|---|---|
| `/` | Sign in or sign up |
| `/mark-bike` | Home page with news and main links |
| `/bikes` | Bike list with search |
| `/bikes/[bikeId]` | One bike, with the purchase button |
| `/bikes/[bikeId]/moreDetailed` | Full specs of one bike |
| `/checkout` | Cart and order summary |
| `/checkout/payment` | Demo payment and order confirmation |
| `/eco-impact-counter` | Community eco impact |
| `/eco-impact-counter/personal-calculator` | Your own eco impact |
| `/circular-program` | Reuse and recycling programs |
| `/terms`, `/privacy`, `/cookies` | Legal and cookie pages |

## API routes

All routes return `401` if you are not signed in.

| Method | URL | What it does |
|---|---|---|
| `GET` | `/api/cart` | Gets your cart |
| `POST` | `/api/cart` | Adds a bike or sets its quantity |
| `DELETE` | `/api/cart` | Removes one bike, or clears the cart if no `bikeId` is sent |
| `GET` | `/api/orders` | Gets your orders, newest first |
| `POST` | `/api/orders` | Turns your cart into an order |
| `GET` | `/api/calculator` | Gets your saved calculator values |
| `PUT` | `/api/calculator` | Saves your calculator values. You need at least one order |

## Database

```mermaid
erDiagram
    orders ||--|{ order_items : contains
    orders {
        serial id PK
        text user_id
        integer total
        text tracking_number
        text status
        timestamp created_at
    }
    order_items {
        serial id PK
        integer order_id FK
        text bike_id
        text bike_name
        integer price
        integer amount
    }
    cart_items {
        serial id PK
        text user_id
        text bike_id
        integer amount
        timestamp updated_at
    }
    personal_calculators {
        text user_id PK
        double daily_distance
        integer riding_days
        text vehicle
        text timeframe
        timestamp updated_at
    }
```

- `user_id` is the user's ID from Clerk. There is no separate users table.
- Each user can have only one cart row per bike.
- `order_items` keeps the bike name and price from the day of the order, so old orders stay correct if a price changes later.
- The bikes are not in the database yet. They are in `src/data/bikes.ts`.

## Known limits

- **Payment is only a demo.** No money is taken and card numbers are not checked.
- **Tracking numbers are random.** They will not work on the UPS website.
- **Orders are saved in several steps.** If one step fails, an order could be saved without its items.
- **The layout is made for desktop.** Small screens need more work.
- **Some parts are display only.** Cookie choices and the newsletter form are not saved.
- **There are no automated tests yet.**

## Next steps

- [ ] Let visitors see the bikes before they sign in
- [ ] Finish the mobile layout and menu from the Figma design
- [ ] Move the bikes into the database
- [ ] Add an admin role and an admin page to add bikes and change prices
- [ ] Check form and API input with Zod
- [ ] Save each order in one step
- [x] Put the app online

## Credits

- Sign-in by [Clerk](https://clerk.com), database by [Neon](https://neon.tech), UI parts from [shadcn/ui](https://ui.shadcn.com)
- News stories link to their original sources in the app
- Bike photos and brand names belong to their owners and are used here for learning only
