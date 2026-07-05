import "./config/env.js";
import express from "express";
import connectDB from "./config/db.js";
import chatRoutes from "./routes/chat.route.js";
import cors from 'cors'
import { app, server } from "./config/socket.js";



app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://microchat-frontend.onrender.com",
    ],
    credentials: true,
  }),
);

const port = process.env.PORT || 5002;

connectDB();


app.use("/api/v1",chatRoutes);

server.listen(port,()=>{
    console.log(`Server running on Port:${port}`)
})