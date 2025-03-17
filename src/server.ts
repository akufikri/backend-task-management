import express from "express";
import { load } from "ts-dotenv";
import cors from "cors";
import mongoose from "mongoose";

import ApiRouter from "./route/api";

const env = load({
  APP_URL: String,
  APP_PORT: Number,
  MONGO_URL: String,
});

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(env.MONGO_URL, {
    dbName: "app-task-managemen",
  })
  .then(() => {
    console.log("Conected");
  })
  .catch((error) => {
    console.log(error);
  });

app.use("/", ApiRouter);

app.listen(env.APP_PORT, () => {
  console.log(`🚀 Server running on port ${env.APP_PORT} : ${env.APP_URL}`);
});
