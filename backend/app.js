import express from "express";
import cors from "cors";
import peopleRoutes from "./routes/people.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/people", peopleRoutes);

export default app;