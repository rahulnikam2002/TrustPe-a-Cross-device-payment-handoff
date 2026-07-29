import { useQuery } from '@tanstack/react-query';
import { deviceApi } from '../../../shared/services/api/device.api';

export function useMyDevices(deviceId: string | null) {
    return useQuery({
        queryKey: ['devices', 'mine', deviceId],
        queryFn: () => deviceApi.getMine(deviceId as string),
        enabled: Boolean(deviceId),
        // refetchInterval: 15_000,
    });
}
