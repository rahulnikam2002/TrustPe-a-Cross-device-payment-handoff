export const formatCurrency = (amount: number | string): string => {
    if (typeof amount === 'string') {
        amount = parseFloat(amount);
    }
    // const hasDecimals = amount % 1 !== 0;
    return `₹${amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
};

export const formatDate = (dateString: string, showTime: boolean) => {
    const date = new Date(dateString);
    const now = new Date();

    const isToday = date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    const isYesterday = date.getDate() === now.getDate() - 1 &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    const time = date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    })

    if (isToday) {
        return `Today, ${time}`;
    }

    if (isYesterday) {
        return `Yesterday, ${time}`;
    }

    return date.toLocaleDateString([], {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }) + `${showTime ? `, ${time}` : ''}`;
}

// export const formatDate = (value: string | Date): string => {
//     const date = typeof value === 'string' ? new Date(value) : value;
//     return date.toLocaleDateString('en-IN', {
//         day: '2-digit',
//         month: 'short',
//         year: 'numeric',
//     });
// };

export const formatTime = (value: string | Date): string => {
    const date = typeof value === 'string' ? new Date(value) : value;
    return date.toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
};

export const formatRelativeTime = (value: string | Date): string => {
    const date = typeof value === 'string' ? new Date(value) : value;
    const diffMs = Date.now() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);

    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;

    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;

    return formatDate(date, false);
};
