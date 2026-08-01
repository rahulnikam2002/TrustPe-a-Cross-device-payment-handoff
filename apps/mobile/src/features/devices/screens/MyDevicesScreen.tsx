import React, { useRef, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Swipeable } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';

import { colors, radius, spacing, typography } from '../../../theme';
import {
    Button,
    ConfirmationModal,
    EmptyState,
    Input,
    SectionHeader,
    SkeletonList,
} from '../../../shared/components';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { useMyDevices } from '../hooks/useDevices';
import { DeviceCard } from '../components/DeviceCard';
import { deviceApi } from '../../../shared/services/api/device.api';
import { toast } from '../../../shared/store/toastStore';
import { getErrorMessage } from '../../../shared/services/api/client';
import { DeviceType } from '../../../types';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function MyDevicesScreen() {
    const navigation = useNavigation<Nav>();
    const queryClient = useQueryClient();
    const deviceId = useDeviceStore((state) => state.deviceId);
    const deviceType = useDeviceStore((state) => state.deviceType);
    const setDeviceName = useDeviceStore((state) => state.setDeviceName);

    const { data, isLoading, refetch, isRefetching } = useMyDevices(deviceId);
    const swipeableRef = useRef<Swipeable | null>(null);

    const [renameValue, setRenameValue] = useState('');
    const [renameVisible, setRenameVisible] = useState(false);
    const [disconnectVisible, setDisconnectVisible] = useState(false);
    const [busy, setBusy] = useState(false);

    const pairedDevice = data?.pairedDevice ?? null;
    const currentDevice = data?.currentDevice ?? null;

    const refreshDevices = () => queryClient.invalidateQueries({ queryKey: ['devices', 'mine', deviceId] });

    const handleRename = async () => {
        if (!renameValue.trim() || !currentDevice) return;
        setBusy(true);
        try {
            await deviceApi.rename(currentDevice.deviceId, renameValue.trim());
            setDeviceName(renameValue.trim());
            toast.success('Device renamed');
            setRenameVisible(false);
            refreshDevices();
        } catch (error) {
            toast.error(getErrorMessage(error, 'Failed to rename device.'));
        } finally {
            setBusy(false);
        }
    };

    const handleDisconnect = async () => {
        if (!currentDevice) return;
        setBusy(true);
        try {
            await deviceApi.disconnect(currentDevice.deviceId);
            toast.success('Device disconnected');
            setDisconnectVisible(false);
            refreshDevices();
        } catch (error) {
            toast.error(getErrorMessage(error, 'Failed to disconnect device.'));
        } finally {
            setBusy(false);
        }
    };

    const renderRightActions = () => (
        <View style={styles.swipeActions}>
            <View
                style={[styles.swipeAction, { backgroundColor: colors.primary }]}
                onTouchEnd={() => {
                    swipeableRef.current?.close();
                    setRenameValue(pairedDevice?.name ?? '');
                    setRenameVisible(true);
                }}
            >
                <Ionicons name="pencil" size={18} color={colors.white} />
                <Text style={styles.swipeActionLabel}>Rename</Text>
            </View>
            <View
                style={[styles.swipeAction, { backgroundColor: colors.danger }]}
                onTouchEnd={() => {
                    swipeableRef.current?.close();
                    setDisconnectVisible(true);
                }}
            >
                <Ionicons name="unlink" size={18} color={colors.white} />
                <Text style={styles.swipeActionLabel}>Disconnect</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={typography.title1}>My Devices</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
            >
                {isLoading ? (
                    <SkeletonList count={2} />
                ) : (
                    <>
                        <SectionHeader title="This Device" />
                        {currentDevice && (
                            <DeviceCard device={currentDevice} isCurrentDevice />
                        )}

                        <View style={{ height: spacing.lg }} />
                        <SectionHeader title="Paired Device" />

                        {pairedDevice ? (
                            <Swipeable ref={swipeableRef} renderRightActions={renderRightActions} overshootRight={false}>
                                <DeviceCard device={pairedDevice} />
                            </Swipeable>
                        ) : (
                            <EmptyState
                                icon="link-outline"
                                title="No device paired"
                                description="Pair a trusted device to send or receive remote payment requests."
                                actionLabel={deviceType === DeviceType.PRIMARY ? 'Pair New Device' : 'Join a Device'}
                                onAction={() => navigation.navigate(deviceType === DeviceType.PRIMARY ? 'PairDevice' : 'JoinDevice')}
                            />
                        )}
                    </>
                )}
            </ScrollView>

            {pairedDevice && (
                <View style={styles.footer}>
                    <Button
                        title="Pair Another Device"
                        variant="secondary"
                        onPress={() => navigation.navigate(deviceType === DeviceType.PRIMARY ? 'PairDevice' : 'JoinDevice')}
                    />
                </View>
            )}

            <ConfirmationModal
                visible={renameVisible}
                title="Rename Device"
                onCancel={() => setRenameVisible(false)}
                onConfirm={handleRename}
                confirmLabel="Save"
                loading={busy}
            >
                <Input value={renameValue} onChangeText={setRenameValue} placeholder="Device name" />
            </ConfirmationModal>

            <ConfirmationModal
                visible={disconnectVisible}
                title="Disconnect Device"
                message="This device will no longer receive or send remote payment requests."
                variant="danger"
                confirmLabel="Disconnect"
                loading={busy}
                onCancel={() => setDisconnectVisible(false)}
                onConfirm={handleDisconnect}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.sm,
        marginBottom: spacing.sm,
    },
    content: {
        padding: spacing.lg,
        paddingTop: 0,
    },
    swipeActions: {
        flexDirection: 'row',
        marginBottom: spacing.sm,
    },
    swipeAction: {
        width: 84,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        marginLeft: spacing.xs,
        borderRadius: radius.lg,
    },
    swipeActionLabel: {
        color: colors.white,
        fontSize: 12,
        fontWeight: '600',
    },
    footer: {
        padding: spacing.lg,
        paddingTop: 0,
    },
});
