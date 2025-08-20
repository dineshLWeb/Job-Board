# Job Board Dashboard

A highly optimized React job board dashboard with advanced UI/UX features, client-side filtering, and minimal re-renders.

## Features

- Debounced search bar
- Remote, tags, job types, and location filters
- Grid/List toggle
- Skeleton loading states
- Error boundaries
- Optimized re-renders (React.memo, useMemo, useCallback)
- Redux Toolkit & Redux Persist
- Material-UI (MUI)
- Framer Motion animations

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

## Setup

1. **Clone the repository**

   ```sh
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies**

   ```sh
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```sh
   npm run dev
   # or
   yarn dev
   ```

4. **Open the app**
   - Visit [http://localhost:5173](http://localhost:5173) in your browser (default Vite port).

## Build for Production

```sh
npm run build
# or
yarn build
```

The output will be in the `dist` folder.

## Notes

- Make sure your API endpoint is configured in `src/api/index.js` or as needed.
- For best performance, use React DevTools to inspect re-renders.

---

Feel free to customize this project for your needs!
