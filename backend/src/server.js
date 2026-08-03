import express from "express";
import { Env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { functions, inngest } from "./config/inngest.js";
import { serve } from "inngest/express";

const app = express();

app.use(express.json());
app.use(clerkMiddleware());
import dns from "node:dns";

app.use("/api/inngest", serve({ client: inngest, functions }));
// set custom DNS servers
dns.setServers(["1.1.1.1", "8.8.8.8"]);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(Env.PORT, () => {
  console.log("Server is running on port:", Env.PORT);
  connectDB();
});
