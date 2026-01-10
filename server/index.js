import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import { parse } from "pg-connection-string";

const app = express();

dotenv.config();

app.use(
  cors({
    origin: "http://localhost:5173", // Vite
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

console.log({ prcess_Env: parse(process.env.DATABASE_URL) });

app.use("/auth", authRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on Port: ${process.env.PORT}`);
});
