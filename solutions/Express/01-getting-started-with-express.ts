/**
 * Case Study 01: Getting Started with Express
 * Greenfield Community Center
 *
 * Challenge:
 * - Add a new route `/contact` that returns the center's contact email
 *   and phone as a JSON object.
 * - Test it by visiting http://localhost:3000/contact
 */

import express, { Request, Response } from "express";

const app = express();
const port = 3001;

// Homepage route
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Greenfield Community Center!");
});

// Events route
app.get("/events", (req: Request, res: Response) => {
  const events = [
    "Yoga Class - Monday 7pm",
    "Gardening Workshop - Wednesday 5pm",
    "Book Club - Friday 6pm",
  ];
  res.json(events);
});

// ===== CHALLENGE: Contact route =====
app.get("/contact", (req: Request, res: Response) => {
  res.json({
    email: "info@greenfieldcenter.org",
    phone: "555-123-4567",
  });
});

// Start server
app.listen(port, () => {
  console.log(`Community Center server running at http://localhost:${port}`);
  console.log("Routes:");
  console.log(`  GET /        → Welcome message`);
  console.log(`  GET /events  → Events list`);
  console.log(`  GET /contact → Contact info (Challenge)`);
});

export { app };
