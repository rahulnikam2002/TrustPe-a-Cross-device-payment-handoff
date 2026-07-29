import { useMutation, useQuery } from '@tanstack/react-query';
import { pairingApi } from '../../../shared/services/api/pairing.api';
import { DeviceType } from '../../../types';

export function useGeneratePairingCode() {
    return useMutation({
        mutationFn: (deviceId: string) => pairingApi.generate(deviceId),
    });
}

export function useConnectPairing() {
    return useMutation({
        mutationFn: (payload: {
            pairingCode: string;
            deviceId: string;
            deviceType: DeviceType;
            expoPushToken: string;
            deviceName?: string;
            platform?: string;
        }) => pairingApi.connect(payload),
    });
}

export function usePairingStatus(pairingCode: string | null, enabled: boolean) {
    return useQuery({
        queryKey: ['pairing', 'status', pairingCode],
        queryFn: () => pairingApi.status(pairingCode as string),
        enabled: Boolean(pairingCode) && enabled,
        refetchInterval: 2000,
    });
}
