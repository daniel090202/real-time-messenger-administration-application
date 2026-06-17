import express from "express";

import "dotenv/config";
import { connectDB } from "./lib/index.js";

const app = express();

const PORT = process.env.PORT;

app.get("/health", (request, response) => {
  response.json({ message: "OK" });
});

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is up and running on port ${PORT}.`);
});
