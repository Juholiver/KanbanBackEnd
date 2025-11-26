import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB Atlas
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

app.get("/", (req, res) => {
    res.send("Kanban API funcionando!");
});

// WebSocket
const server = app.listen(process.env.PORT || 8080, () =>
    console.log("Servidor iniciado")
);

const wss = new WebSocketServer({ server });
wss.on("connection", (ws) => {
    ws.send("Conectado ao WebSocket!");
});