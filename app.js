import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Archivos estáticos
app.use(express.static("public"));

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);

// Ruta para probar errores
app.get("/error", (req, res, next) => {
    next(new Error("Error de prueba"));
});

// Middleware de errores
app.use(errorHandler);

// Ruta principal
app.get("/", (req, res) => {
    res.send("Servidor Full Stack funcionando correctamente");
});

export default app;