import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import mongodb from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRouter.js";

const app = express();
const port = process.env.PORT || 4000;

mongodb();
app.use(express.json());

// Open CORS - allow all origins
app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("welcome");
});

app.use("/auth", authRouter);
app.use("/user", userRouter);

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
