import mongoose from 'mongoose';
import dns from 'dns';

// Node.js v24 SRV lookups via TCP can fail on some DNS servers.
// Google's DNS (8.8.8.8) reliably handles TCP SRV queries required by mongodb+srv.
dns.setServers(['8.8.8.8', '1.1.1.1']);

export const connectDB = async (): Promise<void> => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI is not defined in environment variables');
    }

    await mongoose.connect(uri, { family: 4 });
    console.log('[DB] MongoDB connected');
};
