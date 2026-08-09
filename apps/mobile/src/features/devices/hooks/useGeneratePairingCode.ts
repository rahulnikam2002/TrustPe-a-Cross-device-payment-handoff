import { useMutation } from "@tanstack/react-query";
import { useDeviceStore } from "../../../shared/store/deviceStore"
import { GeneratePairCodeResponseDto, GeneratePairingCodeDto } from "@trustpe/types";
import { deviceApi } from "../services/device.api";

export const useGeneratePairingCode = () => {

    return useMutation<GeneratePairCodeResponseDto, Error, GeneratePairingCodeDto>({
        mutationFn: deviceApi.generatePairingCode,
        onError: (error) => {
            console.error("Failed to generate pairing code:", error.message);
        },
        onSuccess: (data) => {
            console.log("Pairing code generated successfully:", data)
        }
    })
}