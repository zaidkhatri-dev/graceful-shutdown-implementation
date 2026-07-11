import express from "express";
import { isShuttingDown } from "./shutdown";

const app = express()

app.use((req, res, next) => {
    if(isShuttingDown()){
        return res.status(503).send("Server is shutting down");
    }

    next()
})

export default app
