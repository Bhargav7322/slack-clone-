import express from 'express';
import { Env } from './config/env.js';
import { connectDB } from './config/db.js';


const app = express();

import dns from "node:dns";

// set custom DNS servers
dns.setServers(["1.1.1.1", "8.8.8.8"]);

app.get('/', (req, res) => {
res.send('Hello, World!');
})



app.listen(Env.PORT, () => {
  console.log("Server is running on port:",Env.PORT)
  connectDB()
});