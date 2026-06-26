import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";
import routes from "./route/auth.route.js"
import teacherRoutes from "./route/teacher.route.js";
import  classRoutes from "./route/class.route.js"


dotenv.config();

connectDB();


const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api", routes);
app.use("/api", teacherRoutes);
app.use("/api", classRoutes);


app.listen(process.env.PORT, () => {
  console.log(`Server Running On ${process.env.PORT}`);
});
