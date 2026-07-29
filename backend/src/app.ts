import express from 'express';
import cors from 'cors';
import deviceRoutes from './routes/device.routes';
import paymentRoutes from './routes/payment.routes';
import paymentsRoutes from './routes/payments.routes';
import pairingRoutes from './routes/pairing.routes';
import { errorHandler } from './middlewares/errorHandler';
import { ApiResponse } from './types';

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
    const response: ApiResponse = { success: true, data: { status: 'ok' } };
    res.json(response);
});

// Routes
app.use('/device', deviceRoutes);
app.use('/payment', paymentRoutes);
app.use('/payments', paymentsRoutes);
app.use('/pair', pairingRoutes);

// Error handler must be last
app.use(errorHandler);

export default app;
