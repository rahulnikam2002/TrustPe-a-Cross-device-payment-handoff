// import { RegisterDeviceRequestDto } from "../dto";
// import { IDevice } from "../types/user.types";

import { ClientSession, Types } from "mongoose";
import { PairedStatus } from "../../../types";
import { IDevicePair, IPairingSession } from "../types/pairing.types";

export interface IPairingDeviceRepository {
    getPairingSessionStatusForPrimaryDevice(deviceId: string): Promise<string | null>;
    getPairingStatusForPaymentDevice(deviceId: string): Promise<PairedStatus | null>;
    getAndUpdatePairingSession(
        pairingCode: string,
        session: ClientSession,
    ): Promise<IPairingSession & { _id: Types.ObjectId } | null>;
    savePairingSession(dto: IPairingSession): Promise<IPairingSession>;
    updatePairingSession(primaryDeviceId: string, data: IPairingSession): Promise<IPairingSession>;
    saveDevicePairingData(dto: IDevicePair, session: ClientSession,): Promise<IDevicePair>;
    deletePairingSessionById(sessionId: Types.ObjectId, session: ClientSession,): Promise<void>;
    findByTrustedDeviceId(deviceId: string): Promise<IDevicePair | null>;

}