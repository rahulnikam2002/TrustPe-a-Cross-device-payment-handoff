// import { RegisterDeviceRequestDto } from "../dto";
// import { IDevice } from "../types/user.types";

import { PairedStatus } from "../../../types";
import { IPairingSession } from "../types/pairing.types";

export interface IPairingDeviceRepository {
    getPairingSessionStatus(deviceId: string): Promise<string | null>;
    savePairingSession(dto: IPairingSession): Promise<IPairingSession>;
}