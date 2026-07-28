import dotenv from "dotenv";
dotenv.config();

export const Env = {
  PORT: process.env.PORT || 4000,
  MONGO_URL: process.env.MONGO_URL,
  NODE_ENV: process.env.NODE_ENV,
  CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
  STREAM_API_KEY: process.env.STREAM_API_KEY,
  STREAM_API_SECRET: process.env.STREAM_API_SECRET,
  SENTRY_DSN: process.env.SENTRY_DSN,
  INNGEST_SINGING_KEY: process.env.INNGEST_SINGING_KEY,
  INNGEST_EVENT_KEY: process.env.INNGEST_EVENT_KEY,
};

console.log("mongo", Env.MONGO_URL);
