import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from "cookie-parser"
import { logger } from './config/logger';
import { connectDB } from './config/database';
import v1Routes from './routes/v1.routes';
import { errorHandler } from './middlewares/errorHandler';
import swaggerUi from "swagger-ui-express";
import {
    swaggerServe,
    swaggerUiHandler,
} from "./docs/swagger";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(
    "/docs",
    swaggerServe,
    swaggerUiHandler
);

app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to the API" });
})
app.use("/v1", v1Routes)

app.use(errorHandler)

const startServer = async (): Promise<void> => {
    // Connect to the database
    try {
        await connectDB();

        app.listen(process.env.PORT || 3000, () => {
            logger.info(`Server is running on port ${process.env.PORT || 3000}`)
        })
    }
    catch (error) {
        logger.error({ err: error }, 'Failed to connect to the database');
        process.exit(1);
    }
}

startServer()