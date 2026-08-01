import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radius, spacing, typography } from '../../../theme';
import { Avatar, Button, DismissKeyboardView, Input } from '../../../shared/components';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { deviceApi } from '../../../shared/services/api/device.api';
import { toast } from '../../../shared/store/toastStore';
import { getErrorMessage } from '../../../shared/services/api/client';
import { DeviceType } from '../../../types';

export function ProfileScreen() {
    const deviceId = useDeviceStore((state) => state.deviceId);
    const deviceName = useDeviceStore((state) => state.deviceName);
    const deviceType = useDeviceStore((state) => state.deviceType);
    const setDeviceName = useDeviceStore((state) => state.setDeviceName);

    const [name, setName] = useState(deviceName ?? '');
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!deviceId || !name.trim()) return;
        setSaving(true);
        try {
            await deviceApi.rename(deviceId, name.trim());
            setDeviceName(name.trim());
            toast.success('Profile updated');
        } catch (error) {
            toast.error(getErrorMessage(error, 'Failed to update profile.'));
        } finally {
            setSaving(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <DismissKeyboardView>
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <Text style={typography.title1}>Profile</Text>

                <View style={styles.avatarWrap}>
                    <Avatar name={name || 'Device'} size={84} />
                </View>

                <Input label="Device Name" value={name} onChangeText={setName} placeholder="Device name" icon="person-outline" />

                <View style={styles.metaCard}>
                    <Text style={typography.footnote}>DEVICE ROLE</Text>
                    <Text style={typography.bodyMedium}>
                        {deviceType === DeviceType.PRIMARY ? 'Primary Device' : 'Payment Device'}
                    </Text>
                    <View style={styles.divider} />
                    <Text style={typography.footnote}>DEVICE ID</Text>
                    <Text style={typography.bodyMedium} numberOfLines={1}>
                        {deviceId}
                    </Text>
                </View>

                <Button title="Save Changes" onPress={handleSave} loading={saving} disabled={!name.trim()} />
            </ScrollView>
            </DismissKeyboardView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.lg,
    },
    avatarWrap: {
        alignItems: 'center',
        marginVertical: spacing.xl,
    },
    metaCard: {
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        padding: spacing.md,
        marginBottom: spacing.xl,
        gap: spacing.xxs,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: colors.border,
        marginVertical: spacing.sm,
    },
});
