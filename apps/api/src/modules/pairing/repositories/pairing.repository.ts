import { ClientSession, Model, Types } from "mongoose";
import { IPairingDeviceRepository } from "./pairing.repository.interface";
import { PairedStatus } from "../../../types";
import { IDevicePair, IPairingSession } from "../types/pairing.types";

export class PairingRepository implements IPairingDeviceRepository {
    constructor(
        private readonly pairingSessionModel: Model<IPairingSession>,
        private readonly devicePairModel: Model<IDevicePair>
    ) { }

    async getPairingSessionStatusForPrimaryDevice(
        deviceId: string,
    ): Promise<PairedStatus | null> {
        const session = await this.pairingSessionModel
            .findOne({
                primaryDeviceId: deviceId,
                pairedStatus: PairedStatus.PENDING,
                expiresAt: { $gt: new Date() },
            })
            .select("pairedStatus")
            .lean()
            .exec();

        return session?.pairedStatus ?? null;
    }

    async getPairingStatusForPaymentDevice(deviceId: string): Promise<PairedStatus | null> {
        const session = await this.devicePairModel
            .findOne({ trustedDeviceId: deviceId })
            .select("pairedStatus")
            .lean()
            .exec();

        return session?.pairedStatus ?? null;
    }

    async getAndUpdatePairingSession(
        pairingCode: string,
        session: ClientSession,
    ): Promise<IPairingSession & { _id: Types.ObjectId } | null> {
        const pairingSession = await this.pairingSessionModel
            .findOneAndUpdate(
                {
                    pairCode: pairingCode,
                    pairedStatus: PairedStatus.PENDING,
                },
                {
                    $set: {
                        pairedStatus: PairedStatus.PAIRED,
                    },
                },
                {
                    new: true,
                    session,
                },
            )
            .lean()
            .exec();

        return pairingSession;
    }

    async saveDevicePairingData(
        dto: IDevicePair,
        session: ClientSession,
    ): Promise<IDevicePair> {
        const [pairingData] = await this.devicePairModel.create(
            [dto],
            {
                session,
            },
        );

        return pairingData.toObject();
    }

    async deletePairingSessionById(
        sessionId: Types.ObjectId,
        session: ClientSession,
    ): Promise<void> {
        await this.pairingSessionModel
            .deleteOne(
                {
                    _id: sessionId,
                },
                {
                    session,
                },
            )
            .exec();
    }

    async savePairingSession(data: IPairingSession): Promise<IPairingSession> {
        // Atomically update an existing PENDING session for this primaryDeviceId
        // or create a new one. This avoids duplicate-key errors when expired
        // PENDING sessions still exist in the collection.
        const query = {
            primaryDeviceId: data.primaryDeviceId,
            pairedStatus: PairedStatus.PENDING,
        };

        const updatedOrCreated = await this.pairingSessionModel
            .findOneAndUpdate(
                query,
                { $set: data },
                { new: true, upsert: true, setDefaultsOnInsert: true },
            )
            .lean()
            .exec();

        if (!updatedOrCreated) {
            // Fallback to create (should be rare)
            return (await this.pairingSessionModel.create(data)).toObject();
        }

        return updatedOrCreated as IPairingSession;
    }

    async updatePairingSession(
        primaryDeviceId: string,
        data: IPairingSession,
    ): Promise<IPairingSession> {
        // Only update an existing PENDING session for the given primary device.
        const updatedSession = await this.pairingSessionModel
            .findOneAndUpdate(
                { primaryDeviceId, pairedStatus: PairedStatus.PENDING },
                { $set: data },
                { new: true },
            )
            .lean()
            .exec();

        if (!updatedSession) {
            throw new Error("Pairing session not found");
        }

        return updatedSession as IPairingSession;
    }

    async findByTrustedDeviceId(deviceId: string): Promise<IDevicePair | null> {
        return await this.devicePairModel.findOne({ trustedDeviceId: deviceId }).lean().exec()
    }
}