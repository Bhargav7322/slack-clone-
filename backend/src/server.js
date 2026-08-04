// import express from "express";
// import { Env } from "./config/env.js";
// import { connectDB } from "./config/db.js";
// import { clerkMiddleware } from "@clerk/express";
// import { serve } from "inngest/express";
// import { functions, inngest } from "./config/inngest.js";

// const app = express();

// app.use(express.json());
// app.use(clerkMiddleware());
// import dns from "node:dns";

// app.use("/api/inngest", serve({ client: inngest, functions }));
// // set custom DNS servers
// dns.setServers(["1.1.1.1", "8.8.8.8"]);

// app.get("/", (req, res) => {
//   res.send("Hello, World!");
// });

// const startServer = async () => {
//   try {
//     await connectDB();
//     if (Env.NODE_ENV === "production") {
//       app.listen(Env.PORT, () => {
//         console.log("db connectd and env.js working");
//       });
//     }
//   } catch (error) {
//     console.error("Enter starting server:", error);
//     process.exit(1); // Exit the process with a failure code
//   }
// };

// startServer();

// app.listen(Env.PORT, () => {
//   console.log("Server is running on port:", Env.PORT);
//   connectDB();
// });

// export default app;

import express from "express";
import dns from "node:dns";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";

import { Env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { inngest, functions } from "./config/inngest.js";

const app = express();

// Middleware
app.use(express.json());
app.use(clerkMiddleware());

// Set custom DNS servers
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Inngest endpoint
app.use("/api/inngest", serve({ client: inngest, functions }));

// Test route
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(Env.PORT, () => {
      console.log(`✅ Server is running on port ${Env.PORT}`);
      console.log("✅ Database connected successfully");
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;