import dotenv from "dotenv";
dotenv.config();

export const Env = {
  PORT: process.env.PORT || 4000,
//   MONGO_URL: random_mongo_url,
  NODE_ENV:process.env.NODE_ENV   
};
