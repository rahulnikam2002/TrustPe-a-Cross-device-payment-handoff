import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectDB } from './config/database';

const PORT = process.env.PORT || 3000;

const start = async (): Promise<void> => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`[SERVER] Running on port ${PORT}`);
    });
};

start().catch((err) => {
    console.error('[SERVER] Failed to start:', err.message);
    process.exit(1);
});
