import { Model } from "mongoose";
import { IPairingDeviceRepository } from "./pairing.repository.interface";
import { PairedStatus } from "../../../types";
import { IPairingSession } from "../types/pairing.types";

export class PairingRepository implements IPairingDeviceRepository {
    constructor(
        private readonly pairingDeviceModel: Model<IPairingSession>
    ) { }

    async getPairingSessionStatus(deviceId: string): Promise<PairedStatus | null> {
        const session = await this.pairingDeviceModel
            .findOne({ primaryDeviceId: deviceId })
            .select("pairedStatus")
            .lean()
            .exec();

        return session?.pairedStatus ?? null;
    }

    async savePairingSession(data: IPairingSession): Promise<IPairingSession> {
        return (await this.pairingDeviceModel.create(data)).toObject();
    }
}