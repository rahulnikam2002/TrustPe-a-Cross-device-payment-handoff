import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { paymentApi } from '../../../shared/services/api/payment.api';

const PAGE_SIZE = 20;

export function usePaymentHistory() {
    return useInfiniteQuery({
        queryKey: ['payments', 'history'],
        queryFn: ({ pageParam }) => paymentApi.getHistory({ page: pageParam, limit: PAGE_SIZE, sort: 'desc' }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => (lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined),
    });
}

export function usePaymentDetails(paymentRequestId: string | undefined) {
    return useQuery({
        queryKey: ['payments', 'detail', paymentRequestId],
        queryFn: () => paymentApi.getById(paymentRequestId as string),
        enabled: Boolean(paymentRequestId),
    });
}
