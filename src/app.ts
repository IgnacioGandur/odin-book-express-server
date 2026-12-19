import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import keepServerAwake from "./utils/keepServerAwake.js";

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.ALLOWED_ORIGIN,
    },
});

app.get("/", (_req, res) => {
    res.json({
        message: "hello",
    });
});

io.on("connection", (socket) => {
    console.log("Connected: ", socket.id);

    socket.on("disconnect", () => {
        console.log("Disconnected: ", socket.id);
    });
});

const PORT = Number(process.env.PORT) || 3000;

keepServerAwake(process.env.HOST_SERVER_URL);

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
