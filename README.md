# Admin Dashboard Template

A starting point for admin panels, built with Next.js, React, Tailwind CSS and [shadcn/ui](https://ui.shadcn.com). It ships with a complete set of screens filled with invented data and **no backend**, so you can clone it, look around, and replace the demo records with your own.

[![CI](https://github.com/ashaduzzaman/admin-dashboard-template/actions/workflows/ci.yml/badge.svg)](https://github.com/ashaduzzaman/admin-dashboard-template/actions/workflows/ci.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

![Dashboard in dark mode](docs/screenshots/dashboard-dark.png)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Theming](#theming)
- [Adding a page](#adding-a-page)
- [Components](#components)
- [Connecting a real API](#connecting-a-real-api)
- [Accessibility](#accessibility)
- [Good to know](#good-to-know)
- [Deployment](#deployment)
- [Licence and credits](#licence-and-credits)

## Features

- **Four themes:** dark, light, and a high-contrast version of each. The system preference is followed until the visitor chooses, and nothing flashes on load.
- **Built for three widths:** a collapsible sidebar on desktop and tablet; a bottom bar, drawer and card-style tables on phones.
- **Working demo:** search, sort, filter, add, edit and delete all behave. Changes live in memory and reset on reload.
- **Self-contained:** no network requests at run time. The font and icons are bundled.

| Area           | Route                                                         | What it shows                                                          |
| -------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Sign in        | `/login`, `/register`, `/forgot-password`, `/change-password` | Split card with a slideshow, form validation                           |
| Dashboard      | `/`                                                           | Greeting, shortcuts, needs-attention panel, module and stat cards      |
| Analytics      | `/analytics`                                                  | Stat tiles, line and bar charts with period filters and a table view   |
| Inbox          | `/inbox`                                                      | Ticket list and chat-style thread with replies and photos              |
| Products       | `/products`, `/products/[id]`                                 | Grid and list views, search, sorting, detail page                      |
| Orders         | `/orders`, `/orders/new`, `/orders/[id]/print`                | Status tabs, stage stepper, three-step wizard, print layout            |
| Certificates   | `/matrix`                                                     | People-by-requirement matrix with resizable columns and status filters |
| Documents      | `/documents`                                                  | Upload, grid and list, side viewer                                     |
| Checklist      | `/checklist`, `/builder`                                      | Pass or fail form with a submit bar, and an editor for its templates   |
| Administration | `/users`, `/roles`, `/profile`, `/settings`                   | Sortable tables, form dialogs, permission grid, API keys, danger zone  |
| Reference      | `/components`, `/notifications`                               | Every building block on one page; notification list and side panel     |
| Fallbacks      | any unknown address                                           | Page not found, and an error page that keeps the sidebar               |

## Screenshots

| Light dashboard                                          | Analytics                                    |
| -------------------------------------------------------- | -------------------------------------------- |
| ![Light dashboard](docs/screenshots/dashboard-light.png) | ![Analytics](docs/screenshots/analytics.png) |

| Inbox                                | Certificate matrix                                       |
| ------------------------------------ | -------------------------------------------------------- |
| ![Inbox](docs/screenshots/inbox.png) | ![Certificate matrix](docs/screenshots/certificates.png) |

| Products                                   | High contrast                                                         |
| ------------------------------------------ | --------------------------------------------------------------------- |
| ![Products](docs/screenshots/products.png) | ![Orders in high contrast](docs/screenshots/orders-high-contrast.png) |

![Sign-in page](docs/screenshots/sign-in.png)

<p>
  <img src="docs/screenshots/phone-dashboard.png" alt="Dashboard on a phone" width="30%" />
  <img src="docs/screenshots/phone-checklist.png" alt="Checklist on a phone" width="30%" />
  <img src="docs/screenshots/phone-inbox.png" alt="A ticket on a phone" width="30%" />
</p>

## Tech stack

| Package                                                              | Version     | Used for                   |
| -------------------------------------------------------------------- | ----------- | -------------------------- |
| [Next.js](https://nextjs.org) (App Router)                           | 16.5        | Routing, rendering         |
| [React](https://react.dev)                                           | 19.3        | UI                         |
| [Tailwind CSS](https://tailwindcss.com)                              | 4.3         | Styling and theme tokens   |
| [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com) | 4.24 / 1.10 | Accessible components      |
| [Lucide](https://lucide.dev)                                         | 1.94        | Icons                      |
| [Recharts](https://recharts.org)                                     | 3.11        | Charts                     |
| [Motion](https://motion.dev)                                         | 15          | Animation                  |
| TypeScript                                                           | 6.0         | Types                      |
| Vitest, ESLint, Prettier                                             | 5, 10, 3    | Tests, linting, formatting |

TypeScript is held at 6.0 on purpose: the Next.js lint preset does not yet accept TypeScript 7.

When you add packages, npm warns that the React, import and accessibility ESLint plugins declare ESLint 9 as their newest. Linting works; the warnings go away once the plugins catch up.

## Quick start

You need Node.js 22.13 or newer (`.nvmrc` pins the version used in CI).

```bash
git clone https://github.com/ashaduzzaman/admin-dashboard-template.git my-admin
cd my-admin
npm install
npm run dev
```

Open <http://localhost:3000>. Any email and password will sign you in.

| Script                   | Does                                                       |
| ------------------------ | ---------------------------------------------------------- |
| `npm run dev`            | Development server                                         |
| `npm run build`          | Production build, including a type check                   |
| `npm start`              | Serves the production build                                |
| `npm run lint`           | ESLint                                                     |
| `npm run typecheck`      | Route types and `tsc`                                      |
| `npm test`               | Unit tests                                                 |
| `npm run check:contrast` | Checks colour pairs against contrast targets in all themes |
| `npm run format`         | Formats with Prettier                                      |

### Make it yours

1. Put your product name in `src/config/site.ts`.
2. Replace the mark in `src/components/layout/logo.tsx` and `src/app/icon.svg`.
3. Change the colour tokens in `src/app/globals.css`, then run `npm run check:contrast`.
4. Edit the menu in `src/config/navigation.ts` and delete the pages you do not need.

## Project structure

```text
src/
  app/
    (auth)/          sign-in, registration and password pages
    (dashboard)/     every page inside the sidebar shell, one folder per route
    (print)/         pages without app chrome, for printing
    globals.css      theme tokens and the few global rules
  components/
    ui/              shadcn/ui components, restyled
    layout/          shell, sidebar, top bar, phone navigation
    data/            data table, matrix, filters, upload, dialogs
    dashboard/       dashboard cards
    charts/          chart wrappers
    notifications/   notification list and button
  config/            site name and navigation
  context/           notification state
  data/              all demo records
  hooks/             small React hooks
  lib/               framework-free helpers, each with tests
```

A page is a server component that sets the title and renders a client view beside it (`page.tsx` and `something-view.tsx`).

## Theming

Colours are CSS variables declared in `src/app/globals.css` for `html.dark`, `html.light` and their `.high-contrast` versions, then exposed to Tailwind through `@theme inline`. Use the token classes rather than raw colours.

| Token                                         | Use                                                         |
| --------------------------------------------- | ----------------------------------------------------------- |
| `background`, `card`, `popover`, `muted`      | Surfaces                                                    |
| `foreground`, `muted-foreground`              | Text                                                        |
| `primary` / `primary-foreground`              | Filled buttons and selected states                          |
| `primary-text`                                | Links and icons in the brand colour                         |
| `success`, `warning`, `destructive`, `danger` | State. `destructive` for text, `danger` for fills           |
| `soft-*`                                      | Tinted badges                                               |
| `chart-1` to `chart-5`                        | Chart series, chosen to stay apart for colour-blind readers |

The state colours mean something, so keep them out of charts and decoration.

## Adding a page

1. Create `src/app/(dashboard)/reports/page.tsx`:

   ```tsx
   import type { Metadata } from "next";
   import { PageHeader } from "@/components/data/page-header";

   export const metadata: Metadata = { title: "Reports" };

   export default function ReportsPage() {
     return <PageHeader title="Reports" description="What happened this month" />;
   }
   ```

2. Add it to `src/config/navigation.ts`, in `mainNav` or in one of the `navSections`:

   ```ts
   { label: "Reports", href: "/reports", icon: ChartColumnIcon },
   ```

The sidebar, the highlighted item and the open section follow from that file.

## Components

Open `/components` to see them all.

- **From shadcn/ui:** button, card, input, textarea, select, combobox, checkbox, radio group, switch, field, input group, tabs, toggle group, badge, alert, empty, skeleton, spinner, progress, avatar, breadcrumb, pagination, table, dialog, alert dialog, sheet, drawer, dropdown menu, popover, tooltip, accordion, sidebar, chart, toast, message, bubble and attachment.
- **Built for this template:** data table that turns into cards, status matrix, column resizer, confirm and form dialogs, search field, tag input, date range filter, file upload, stepper, stat, module and grouped cards, attention panel, sparkline, count-up, radial menu, bottom navigation, notification list and the sign-in slideshow.

To add another shadcn/ui component:

```bash
npx shadcn@latest add <name>
```

`components.json` already points it at the right folders. New components arrive with the default shadcn sizes; the ones here use 40 to 44 px controls, so compare with `ui/button.tsx` and adjust.

## Connecting a real API

The demo has two stand-ins to replace.

**Data.** Each list is a small in-memory store in `src/data`, read with `useStore` and changed with `add`, `update` and `remove`. Replace those calls with your data fetching (server components, server actions, or a client library). The rules in `src/lib` (order stages, certificate status, ticket state, checklist progress) are plain functions and can stay.

```ts
// Demo
const users = useStore(userStore);
userStore.update(id, { status: "Suspended" });

// Yours, for example
const users = await db.user.findMany();
await suspendUser(id); // a server action
```

**Sign-in.** `src/lib/session.ts` keeps a pretend session in `localStorage`, and `components/layout/auth-guard.tsx` redirects in the browser. That is for the demo only and protects nothing. With a real backend, check the session on the server, before the page renders, and check permissions again in every action that changes data.

Also replace the fixed `DEMO_TODAY` date in `src/data/demo.ts` with the current date.

## Accessibility

- Every control is reachable and usable from the keyboard; a skip link leads to the content.
- Status is always shown with words or an icon as well as colour.
- Charts have a table view.
- Animation is reduced when the system asks for it.
- `npm run check:contrast` checks the colour pairs in all four themes.

If you change components or colours, test again with a keyboard and a screen reader: the checks here do not prove that your version is accessible.

## Good to know

- `cacheComponents` is on. Next.js keeps recently visited pages alive, so form input survives moving between pages.
- For the same reason, do not call `new Date()` or `Math.random()` while rendering; use the `useNow` hook or an event handler.
- Toast messages appear top right and can cover header buttons for a few seconds.

## Deployment

The build needs a Node.js server (`npm run build`, then `npm start`) or a host that runs Next.js, such as Vercel. No environment variables are needed until you add a backend. Static export is not set up: the product and print pages are rendered per address.

## Licence and credits

Released under the [MIT licence](LICENSE).

- [Inter](https://rsms.me/inter/) font, SIL Open Font License (`src/app/fonts/LICENSE.txt`)
- [Lucide](https://lucide.dev) icons, ISC licence
- [shadcn/ui](https://ui.shadcn.com) and [Base UI](https://base-ui.com), MIT licence
- Illustrations and all demo data were made for this template; the people and companies in it are invented
