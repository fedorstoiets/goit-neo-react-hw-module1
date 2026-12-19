# React Homework — Module 1: Components & Styling

GoIT Neoversity • Topic 2: Components and styling

A single-page React application that displays a social profile, a friends list,
and a transaction history. The project demonstrates reusable functional
components, props, conditional styling, rendering lists with stable keys, and
component-scoped CSS Modules. All three assignments appear on the same page.

## Submission links

- [GitHub repository](https://github.com/fedorstoiets/goit-neo-react-hw-module1)
- [Live application on Vercel](https://goit-neo-react-hw-module1-seven-gamma.vercel.app/)
- [Download the latest repository ZIP](https://github.com/fedorstoiets/goit-neo-react-hw-module1/archive/refs/heads/main.zip)

## Implemented assignments

### 1. Social network profile — `Profile`

Displays the user's avatar, name, social media tag, location, and three activity
statistics (followers, views, and likes). All values come from props rather than
being hardcoded inside the component.

The provided user dataset is stored in `src/userData.json`. The root component
maps `username` to `name` and `avatar` to `image`.

### 2. Friends list — `FriendList` and `FriendListItem`

Renders the five friends supplied in `src/friends.json`. Each friend is displayed
as a card with a 48-pixel avatar, name, and presence status. The `isOnline`
boolean determines both the status text and its CSS Module class: green
**Online** or red **Offline**.

`FriendList` maps the data into list items using each friend's unique `id` as
the React key. A separate `FriendListItem` renders the content of each card.

### 3. Transaction history — `TransactionHistory`

Displays the nine supplied transactions from `src/transactions.json` in a
semantic table with Type, Amount, and Currency columns. Each transaction has its
own row and unique `id` key. Amounts are displayed as supplied, preserving decimal
places. Transaction types are capitalized visually with CSS.

## Component API

| Component            | Props                                       | Responsibility                                       |
| -------------------- | ------------------------------------------- | ---------------------------------------------------- |
| `App`                | None                                        | Imports JSON data and composes all three assignments |
| `Profile`            | `name`, `tag`, `location`, `image`, `stats` | Displays the user profile and activity statistics    |
| `FriendList`         | `friends`                                   | Renders a list of friend cards                       |
| `FriendListItem`     | `avatar`, `name`, `isOnline`                | Displays one friend and its online status            |
| `TransactionHistory` | `items`                                     | Renders the transaction table                        |

The `stats` object contains numeric `followers`, `views`, and `likes` properties.
The `friends` array contains objects with `id`, `avatar`, `name`, and `isOnline`.
The `items` array contains objects with `id`, `type`, `amount`, and `currency`.

Every React component uses a default export. The data flow is one-way:
`App` passes data to its child components, and `FriendList` passes each friend's
individual properties to `FriendListItem`.

## Technology stack

- **React 19** — functional components and JSX.
- **Vite 7** — development server and production bundler.
- **CSS Modules** — scoped styling for all components and the root layout.
- **ESLint** — JavaScript and React code checks.
- **Prettier** — consistent code formatting.
- **GitHub Actions** — automated quality checks.
- **Vercel** — production hosting and Git-based deployments.

The application is responsive. The profile and friends sections appear side by
side on larger screens and stack on smaller screens. The transaction table
supports horizontal scrolling when needed. No API key, backend, or environment
variables are required. Avatar images use the URLs provided in the assignment.

## Project structure

```text
goit-neo-react-hw-module1/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Profile/
│   │   │   ├── Profile.jsx
│   │   │   └── Profile.module.css
│   │   ├── FriendList/
│   │   │   ├── FriendList.jsx
│   │   │   └── FriendList.module.css
│   │   ├── FriendListItem/
│   │   │   ├── FriendListItem.jsx
│   │   │   └── FriendListItem.module.css
│   │   └── TransactionHistory/
│   │       ├── TransactionHistory.jsx
│   │       └── TransactionHistory.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── userData.json
│   ├── friends.json
│   ├── transactions.json
│   ├── index.css
│   └── main.jsx
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Getting started

Use Node.js 22 (22.12 or newer within the 22.x release line) and npm.

```bash
git clone https://github.com/fedorstoiets/goit-neo-react-hw-module1.git
cd goit-neo-react-hw-module1
npm ci
npm run dev
```

Open the local URL displayed by Vite (normally `http://localhost:5173/`).

## Quality checks

```bash
npm run lint
npm run format:check
npm run build
```

| Command                | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start the local development server                |
| `npm run lint`         | Check the JavaScript and JSX with ESLint          |
| `npm run format`       | Apply Prettier formatting                         |
| `npm run format:check` | Verify formatting without modifying files         |
| `npm run build`        | Generate an optimized production build in `dist/` |
| `npm run preview`      | Preview the production build locally              |

The GitHub Actions workflow also runs formatting, linting, and a production
build on pushes and pull requests.

### Acceptance checklist

- [x] Repository is named `goit-neo-react-hw-module1`.
- [x] GitHub and live Vercel URLs are provided.
- [x] Project uses Vite.
- [x] Live application was tested in Chromium with no console errors or warnings.
- [x] Each component under `src/components` has a matching JSX and CSS Module file
      in its own named folder.
- [x] Components use default exports.
- [x] All three tasks render within the root `App` component on one page.
- [x] Every required prop is supplied at the point of use.
- [x] JavaScript is formatted with Prettier; lint and production build pass.
- [x] Component styling uses CSS Modules.
- [x] All three original assignment datasets are stored in separate JSON files.

A production smoke test confirmed that the Vercel page returned HTTP 200, all
six avatars loaded, all five friend cards and nine transaction rows rendered,
and the browser reported no console errors, warnings, or failed requests. The
layout was also checked at a 360-pixel mobile viewport.

To repeat the runtime check, visit the Vercel URL, open browser developer tools
(F12), select Console, and reload the page.

## Deployment

The repository is connected to Vercel. The configuration in `vercel.json`
specifies:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Vercel builds and deploys changes pushed to the production branch (`main`).
