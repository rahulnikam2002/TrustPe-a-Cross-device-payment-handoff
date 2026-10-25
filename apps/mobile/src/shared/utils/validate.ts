export const validateAmount = (value: string): string | null => {
    const parsedAmount = Number(value);

    if (!value.trim() || !Number.isFinite(parsedAmount)) {
        return "Please enter a valid amount";
    }

    if (parsedAmount <= 0) {
        return "Amount must be greater than ₹0";
    }

    if (parsedAmount > 100000) {
        return "Amount cannot exceed ₹1,00,000";
    }

    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        return "Enter an amount with up to 2 decimal places";
    }

    return null;
};