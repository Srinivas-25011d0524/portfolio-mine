# Bandi Srinivas – MERN Portfolio (MongoDB Atlas)

React (Vite) frontend + Express/Node API + MongoDB Atlas via Mongoose.

## Setup

1. Install everything:
   ```
   npm run install:all
   ```
2. Create `server/.env` from `server/.env.example` and paste your Atlas connection string into `MONGODB_URI`
   (in Atlas: Connect → Drivers; also add your IP under Network Access).
3. Load the portfolio data into Atlas:
   ```
   npm run seed
   ```
4. Run server (port 5000) and client (port 5173) together:
   ```
   npm run dev
   ```
   Open http://localhost:5173

## Replacing the data later

- Edit `server/seed/seed.js` and run `npm run seed` again, **or**
- Send a `PUT /api/profile` request with the new JSON.
- Replace the photo at `client/public/assets/bandi_srinivas.jpg` (keep the name or update `photo` in the seed).
- Colours are CSS variables at the top of `client/src/styles.css`.

## Production

```
npm run build
npm start
```
Express serves the built React app and the API on one port.

Note: `PUT /api/profile` is unauthenticated – add auth or remove it before deploying publicly.
