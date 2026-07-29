import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(
    name: RouteName,
    params: RootStackParamList[RouteName]
): void {
    if (navigationRef.isReady()) {
        // @ts-expect-error - generic navigate signature across route params
        navigationRef.navigate(name, params);
    }
}
