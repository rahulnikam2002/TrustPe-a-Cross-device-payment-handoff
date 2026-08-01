import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { parseUpiUri } from '../../../shared/utils/upiParser';
import { colors, radius, spacing, typography } from '../../../theme';
import { Button } from '../../../shared/components';
import { toast } from '../../../shared/store/toastStore';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Scanner'>;

export function QRScannerScreen() {
    const navigation = useNavigation<Nav>();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) {
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Ionicons name="camera-outline" size={40} color={colors.white} />
                <Text style={[typography.title3, styles.permissionTitle]}>Camera access needed</Text>
                <Text style={[typography.body, styles.permissionText]}>
                    RemotePay needs camera access to scan merchant UPI QR codes.
                </Text>
                <Button title="Grant Permission" onPress={requestPermission} style={styles.permissionButton} />
            </View>
        );
    }

    const handleBarCodeScanned = ({ data }: { data: string }) => {
        if (scanned) return;
        setScanned(true);

        const parsed = parseUpiUri(data);
        if (!parsed) {
            toast.error('This does not look like a UPI QR code.');
            setTimeout(() => setScanned(false), 1200);
            return;
        }

        navigation.replace('Amount', { upiData: parsed });
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFill}
                facing="back"
                onBarcodeScanned={handleBarCodeScanned}
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            />
            <View style={styles.frameOverlay} pointerEvents="none">
                <View style={styles.frame} />
            </View>
            <View style={styles.overlay}>
                <Text style={styles.overlayText}>Point camera at UPI QR code</Text>
            </View>
            <View style={styles.closeButton}>
                <Ionicons
                    name="close-circle"
                    size={36}
                    color="rgba(255,255,255,0.9)"
                    onPress={() => navigation.goBack()}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.black,
    },
    permissionContainer: {
        flex: 1,
        backgroundColor: colors.textPrimary,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    permissionTitle: {
        color: colors.white,
        marginTop: spacing.md,
        marginBottom: spacing.xs,
    },
    permissionText: {
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    permissionButton: {
        minWidth: 200,
    },
    frameOverlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
    frame: {
        width: 240,
        height: 240,
        borderRadius: radius.xl,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.8)',
    },
    overlay: {
        position: 'absolute',
        bottom: 80,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    overlayText: {
        color: colors.white,
        fontSize: 15,
        fontWeight: '500',
        backgroundColor: 'rgba(15,23,42,0.6)',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
    },
    closeButton: {
        position: 'absolute',
        top: 56,
        right: spacing.lg,
    },
});
