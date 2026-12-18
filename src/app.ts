import "dotenv/config";
import express from "express";
import { createServer } from "http";

const app = express();
const server = createServer(app);

app.get("/", (_req, res) => {
    res.json({
        message: "hello",
    });
});

const PORT = Number(process.env.PORT) || 3000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
