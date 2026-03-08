import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import logger from "./middleware/logger.js";
import courseRoutes from "./routes/courses.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(logger);

// connect routes
app.use("/", courseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});