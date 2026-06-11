/**
 * Case Study 02: Organizing Your Express Project for Scalability
 * Greenfield Community Center
 *
 * Challenge:
 * - Add a new route `/contact` in `routes/contact.js` that returns
 *   the center's contact info as JSON.
 * - Mount it in `app.js` at `/contact`.
 * - Test by visiting http://localhost:3000/contact
 */

import express, { Request, Response } from "express";

// We'll create modular routers instead of having everything in one file

// ===== routes/events.ts (modular router) =====
const eventsRouter = express.Router();
eventsRouter.get("/", (req: Request, res: Response) => {
  res.json([
    "Yoga Class - Monday 7pm",
    "Gardening Workshop - Wednesday 5pm",
    "Book Club - Friday 6pm",
  ]);
});

// ===== CHALLENGE: routes/contact.ts =====
const contactRouter = express.Router();
contactRouter.get("/", (req: Request, res: Response) => {
  res.json({
    email: "info@greenfieldcenter.org",
    phone: "555-123-4567",
  });
});

// ===== Main app =====
const app = express();
const port = 3002;

app.use(express.json());

// Mount modular routers
app.use("/events", eventsRouter);
app.use("/contact", contactRouter); // Challenge route

// Homepage
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Greenfield Community Center!");
});

// Serve static files (optional)
app.use(express.static("public"));

// Start server
app.listen(port, () => {
  console.log(`Greenfield Center running at http://localhost:${port}`);
  console.log("Modular Routes:");
  console.log(`  GET /        → Welcome`);
  console.log(`  GET /events  → Events (routes/events.ts)`);
  console.log(`  GET /contact → Contact (routes/contact.ts) — CHALLENGE`);
});

export { app };
