import express from 'express';
import { Env } from './config/env.js';


const app = express();

app.get('/', (req, res) => {
res.send('Hello, World!');
})

app.listen(Env.PORT, () => {
  console.log("Server is running on port:",Env.PORT)
});