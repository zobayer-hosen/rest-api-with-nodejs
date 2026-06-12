import 'dotenv/config';
import express from 'express';
import { connectDB, disconnectDB } from './config/db.js';

import movieRoutes from './routes/movieRoutes.js';
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";

const app = express();

//body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));//to parse urlencoded data from forms

connectDB();

app.use('/movies', movieRoutes); //localhost:8080/movies/hello
app.use("/auth", authRoutes);//localhost:8080/auth/register
app.use("/watchlist", watchlistRoutes);//localhost:8080/watchlist/

const PORT = 8080;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

//Handle Undhandled promise rejections (like database connection failure)
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err);
    if (server) {
        server.close(async () => {
            await disconnectDB();
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
});

//Handle uncaught exceptions (like syntax errors)
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
    if (server) {
        server.close(async () => {
            await disconnectDB();
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
});

//Graceful shutdown on SIGINT (Ctrl+C)
process.on("SIGINT", () => {
    console.log("SIGINT received, shutting down gracefully...");
    if (server) {
        server.close(async () => {
            await disconnectDB();
            process.exit(0);
        });
    } else {
        process.exit(0);
    }
});


