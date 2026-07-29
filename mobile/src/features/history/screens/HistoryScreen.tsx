import React, { useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { colors, spacing, typography } from '../../../theme';
import { EmptyState, SearchBar, SkeletonList } from '../../../shared/components';
import { usePaymentHistory } from '../hooks/useHistory';
import { PaymentListItem } from '../components/PaymentListItem';
import { RootStackParamList } from '../../../navigation/types';
import { PaymentRequest } from '../../../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HistoryScreen() {
    const navigation = useNavigation<Nav>();
    const [query, setQuery] = useState('');
    const {
        data,
        isLoading,
        isError,
        refetch,
        isRefetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = usePaymentHistory();

    const items: PaymentRequest[] = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);

    const filtered = useMemo(() => {
        if (!query.trim()) return items;
        const q = query.trim().toLowerCase();
        return items.filter(
            (item) => item.merchantName.toLowerCase().includes(q) || item.upiId.toLowerCase().includes(q)
        );
    }, [items, query]);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={typography.title1}>History</Text>
            </View>

            <View style={styles.searchWrap}>
                <SearchBar value={query} onChangeText={setQuery} placeholder="Search merchant or UPI ID" />
            </View>

            {isLoading ? (
                <View style={styles.listContent}>
                    <SkeletonList count={6} />
                </View>
            ) : isError ? (
                <EmptyState
                    icon="cloud-offline-outline"
                    title="Couldn't load history"
                    description="Check your connection and try again."
                    actionLabel="Retry"
                    onAction={() => refetch()}
                />
            ) : filtered.length === 0 ? (
                <EmptyState
                    icon="receipt-outline"
                    title="No payments yet"
                    description="Your completed and pending payment requests will show up here."
                />
            ) : (
                <FlatList
                    data={filtered}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <PaymentListItem
                            item={item}
                            onPress={() => navigation.navigate('PaymentDetails', { paymentRequestId: item._id })}
                        />
                    )}
                    refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
                    onEndReachedThreshold={0.4}
                    onEndReached={() => {
                        if (hasNextPage && !isFetchingNextPage) fetchNextPage();
                    }}
                />
            )}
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
    },
    searchWrap: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.md,
        marginBottom: spacing.xs,
    },
    listContent: {
        padding: spacing.lg,
        paddingTop: spacing.xs,
    },
});
