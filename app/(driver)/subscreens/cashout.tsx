import { useBalance } from "@/contexts/BalanceContext"; // ✅ ADDED
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// --- Color Palette ---
const COLORS = {
    primary: "#4B0082",
    accent: "#7A52AA",
    background: "#F2F4F8",
    card: "#FFFFFF",
    text: "#1F2937",
    muted: "#6B7280",
    subtle: "#E0E3EB",
    success: "#10B981",
    danger: "#EF4444",
};

// Interface definition
interface BankOption {
    name: string;
    icon: keyof typeof Ionicons.glyphMap;
}

// --- Data Definitions ---
const LOCAL_BANKS: BankOption[] = [
    { name: "GCash", icon: "wallet-outline" },
    { name: "BPI", icon: "business-outline" },
    { name: "BDO", icon: "business-outline" },
    { name: "UnionBank", icon: "business-outline" },
    { name: "Metrobank", icon: "business-outline" },
];

interface Transaction {
    id: string;
    date: Date;
    bank: string;
    account: string;
    amount: string;
    fee: string;
    status: "Pending" | "Completed" | "Failed"; // ✅ fixed
}

// --- Utility Functions ---
const formatCurrency = (amount: number | string) => {
    const num = typeof amount === "string" ? parseFloat(amount) : amount;
    if (isNaN(num)) return "₱0.00";
    return `₱${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
};

const formatDate = (date: Date) => {
    return date.toLocaleString("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

// --- Main Component ---
export default function CashoutScreen() {
    // ✅ Replaced with context-based balance + transactions
    const { balance: currentBalance, transactions, updateBalance, addTransaction } = useBalance();

    // Local UI states
    const [selectedBank, setSelectedBank] = useState<BankOption | null>(null);
    const [account, setAccount] = useState("");
    const [amount, setAmount] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

    // --- Validation and Computations ---
    const amountFloat = parseFloat(amount) || 0;
    const estimatedFee = amountFloat * 0.005;
    const estimatedTotalDebit = amountFloat + estimatedFee;

    const isFormValid =
        selectedBank &&
        account.length >= 5 &&
        amountFloat > 100 &&
        estimatedTotalDebit <= currentBalance;

    const handleConfirmCashout = () => {
        if (estimatedTotalDebit > currentBalance) {
            setError("Insufficient balance to cover the amount and service fee.");
            return;
        }
        if (!isFormValid) return;
        setError(null);
        setShowConfirmModal(true);
    };

    // --- Cashout Process ---
    const executeCashout = async () => {
        if (!selectedBank || !isFormValid || isLoading) return;

        setShowConfirmModal(false);
        setError(null);

        try {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 1500));

            if (estimatedTotalDebit > currentBalance) {
                throw new Error("Insufficient balance: Cannot cover the amount and service fee.");
            }

            const newTransaction: Transaction = {
                id: `TX${Date.now().toString().slice(-6)}`,
                date: new Date(),
                bank: selectedBank.name,
                account: account,
                amount: amountFloat.toFixed(2),
                fee: estimatedFee.toFixed(2),
                status: "Pending",
            };

            // ✅ Updated to use context functions
            addTransaction(newTransaction);
            updateBalance(-estimatedTotalDebit);

            // Reset fields
            setSelectedBank(null);
            setAccount("");
            setAmount("");
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "An unknown cashout error occurred.";
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleTransactionPress = (transaction: Transaction) => {
        setSelectedTransaction(transaction);
        setShowDetailModal(true);
    };

    // --- Subcomponents (BankSelector, Modals, etc.) ---
    const BankSelector = () => (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bankSelectorContainer}
        >
            {LOCAL_BANKS.map((bank) => (
                <TouchableOpacity
                    key={bank.name}
                    style={[
                        styles.bankButton,
                        selectedBank?.name === bank.name && styles.bankButtonSelected,
                    ]}
                    onPress={() => setSelectedBank(bank)}
                >
                    <Ionicons
                        name={bank.icon}
                        size={24}
                        color={
                            selectedBank?.name === bank.name ? COLORS.card : COLORS.primary
                        }
                    />
                    <Text
                        style={[
                            styles.bankText,
                            selectedBank?.name === bank.name && styles.bankTextSelected,
                        ]}
                    >
                        {bank.name}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );

    const DetailRow = ({
        label,
        value,
        status,
        isTotal = false,
    }: {
        label: string;
        value: string;
        status?: "Pending" | "Completed" | "Failed"; // ✅ added "Failed"
        isTotal?: boolean;
    }) => (
        <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, isTotal && styles.detailTotalLabel]}>{label}</Text>
            {status ? (
                <Text
                    style={[
                        styles.detailValue,
                        status === "Completed"
                            ? { color: COLORS.success }
                            : status === "Pending"
                            ? { color: COLORS.accent }
                            : { color: COLORS.danger }, // ✅ handles "Failed"
                    ]}
                >
                    {value}
                </Text>
            ) : (
                <Text style={[styles.detailValue, isTotal && styles.detailTotalValue]}>
                    {value}
                </Text>
            )}
        </View>
    );


    const CashoutConfirmationModal = () => (
        <Modal
            animationType="fade"
            transparent
            visible={showConfirmModal}
            onRequestClose={() => setShowConfirmModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Confirm Cashout</Text>
                    <Text style={styles.modalText}>
                        You will withdraw{" "}
                        <Text style={{ fontWeight: "700", color: COLORS.primary }}>
                            {formatCurrency(amountFloat)}
                        </Text>{" "}
                        to your <Text style={{ fontWeight: "700" }}>{selectedBank?.name}</Text>{" "}
                        account.
                    </Text>

                    <View style={styles.modalSummary}>
                        <Text style={styles.modalSummaryText}>Transfer Amount:</Text>
                        <Text style={styles.modalSummaryValue}>
                            {formatCurrency(amountFloat)}
                        </Text>
                    </View>

                    <View style={styles.modalSummary}>
                        <Text style={styles.modalSummaryText}>Service Fee (0.5%):</Text>
                        <Text style={styles.modalSummaryValue}>
                            {formatCurrency(estimatedFee)}
                        </Text>
                    </View>

                    <View style={styles.modalSummaryTotal}>
                        <Text style={styles.modalSummaryText}>Total Debit:</Text>
                        <Text
                            style={[styles.modalSummaryValue, { fontWeight: "700" }]}
                        >
                            {formatCurrency(estimatedTotalDebit)}
                        </Text>
                    </View>

                    <View style={styles.modalButtonRow}>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.modalButtonCancel]}
                            onPress={() => setShowConfirmModal(false)}
                        >
                            <Text style={styles.modalButtonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.modalButtonConfirm]}
                            onPress={executeCashout}
                            disabled={isLoading}
                        >
                            <Text style={[styles.modalButtonText, { color: COLORS.card }]}>
                                {isLoading ? "Processing..." : "Confirm"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );

    const TransactionDetailModal = () => (
        <Modal
            animationType="slide"
            transparent
            visible={showDetailModal}
            onRequestClose={() => setShowDetailModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, styles.detailModalContent]}>
                    <Text style={[styles.modalTitle, { color: COLORS.primary }]}>
                        Transaction Details
                    </Text>

                    {selectedTransaction && (
                        <View style={styles.detailContainer}>
                            <DetailRow label="ID" value={selectedTransaction.id} />
                            <DetailRow
                                label="Status"
                                value={selectedTransaction.status}
                                status={selectedTransaction.status}
                            />
                            <DetailRow
                                label="Date/Time"
                                value={formatDate(selectedTransaction.date)}
                            />
                            <DetailRow
                                label="Bank/Wallet"
                                value={selectedTransaction.bank}
                            />
                            <DetailRow
                                label="Account No."
                                value={selectedTransaction.account}
                            />
                            <View style={styles.detailDivider} />
                            <DetailRow
                                label="Transfer Amount"
                                value={formatCurrency(selectedTransaction.amount)}
                                isTotal
                            />
                            <DetailRow
                                label="Service Fee"
                                value={formatCurrency(selectedTransaction.fee)}
                                isTotal
                            />
                            <DetailRow
                                label="Total Withdrawn"
                                value={formatCurrency(
                                    parseFloat(selectedTransaction.amount) +
                                        parseFloat(selectedTransaction.fee)
                                )}
                                isTotal
                            />
                        </View>
                    )}

                    <TouchableOpacity
                        style={[
                            styles.modalButton,
                            styles.modalButtonConfirm,
                            { width: "100%" },
                        ]}
                        onPress={() => setShowDetailModal(false)}
                    >
                        <Text style={[styles.modalButtonText, { color: COLORS.card }]}>
                            OK
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                {/* Balance Header */}
                <View style={styles.balanceCard}>
                    <Text style={styles.balanceHeader}>INSTAfood Available Balance</Text>
                    <Text style={styles.balanceAmount}>
                        {formatCurrency(currentBalance)}
                    </Text>
                    <Text style={styles.balanceMuted}>Current funds for cashout</Text>
                    <Ionicons
                        name="eye-outline"
                        size={24}
                        color={COLORS.card}
                        style={styles.balanceIcon}
                    />
                </View>

                {/* Cashout Form */}
                <View style={styles.formCard}>
                    <Text style={styles.formTitle}>Select Cashout Method</Text>
                    <BankSelector />

                    {error && (
                        <View style={styles.errorContainer}>
                            <Ionicons name="warning-outline" size={18} color={COLORS.danger} />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    {selectedBank && (
                        <View>
                            <Text style={styles.label}>
                                Account / Number for {selectedBank.name}
                            </Text>
                            <TextInput
                                placeholder={`Enter ${selectedBank.name} account number`}
                                keyboardType="numeric"
                                style={styles.input}
                                value={account}
                                onChangeText={setAccount}
                            />

                            <Text style={styles.label}>Amount to Withdraw (PHP)</Text>
                            <TextInput
                                placeholder="₱0.00 (Minimum ₱100.00)"
                                keyboardType="numeric"
                                style={styles.input}
                                value={amount}
                                onChangeText={setAmount}
                            />

                            <TouchableOpacity
                                style={[
                                    styles.button,
                                    (!isFormValid || isLoading) && styles.buttonDisabled,
                                ]}
                                onPress={handleConfirmCashout}
                                disabled={!isFormValid || isLoading}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color={COLORS.card} />
                                ) : (
                                    <>
                                        <Ionicons
                                            name="cash-outline"
                                            size={22}
                                            color={COLORS.card}
                                            style={{ marginRight: 8 }}
                                        />
                                        <Text style={styles.buttonText}>
                                            Review & Withdraw{" "}
                                            {formatCurrency(amountFloat)}
                                        </Text>
                                    </>
                                )}
                            </TouchableOpacity>

                            {amountFloat > 0 &&
                                estimatedTotalDebit <= currentBalance && (
                                    <View style={styles.feeSummary}>
                                        <Text style={styles.feeText}>
                                            Service Fee (0.5%):{" "}
                                            <Text style={{ fontWeight: "700" }}>
                                                {formatCurrency(estimatedFee)}
                                            </Text>
                                        </Text>
                                        <Text style={styles.feeTotalText}>
                                            Total Debit:{" "}
                                            <Text style={{ fontWeight: "700" }}>
                                                {formatCurrency(estimatedTotalDebit)}
                                            </Text>
                                        </Text>
                                    </View>
                                )}
                            {amountFloat > 0 &&
                                estimatedTotalDebit > currentBalance && (
                                    <Text style={styles.balanceWarning}>
                                        Note: Total debit (
                                        {formatCurrency(estimatedTotalDebit)}) exceeds
                                        available balance.
                                    </Text>
                                )}
                        </View>
                    )}
                </View>

                {/* Transaction History */}
                <View style={[styles.formCard, { marginBottom: 40 }]}>
                    <Text style={styles.formTitle}>Transaction History</Text>
                    {transactions.length === 0 ? (
                        <Text style={styles.mutedText}>No transactions yet.</Text>
                    ) : (
                        transactions.map((tx) => (
                            <TouchableOpacity
                                key={tx.id}
                                style={styles.transactionRow}
                                onPress={() => handleTransactionPress(tx)}
                            >
                                <View style={styles.txInfo}>
                                    <Text style={styles.txAmount}>
                                        {formatCurrency(tx.amount)}
                                    </Text>
                                    <Text style={styles.txDate}>
                                        {formatDate(tx.date)} via {tx.bank}
                                    </Text>
                                </View>
                                <View style={styles.txStatusContainer}>
                                    <Text
                                        style={[
                                            styles.txStatus,
                                            tx.status === "Completed"
                                                ? styles.txStatusCompleted
                                                : styles.txStatusPending,
                                        ]}
                                    >
                                        {tx.status}
                                    </Text>
                                    <Ionicons
                                        name="chevron-forward-outline"
                                        size={16}
                                        color={COLORS.muted}
                                    />
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                </View>
            </ScrollView>

            {/* Modals */}
            <CashoutConfirmationModal />
            <TransactionDetailModal />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },

    // --- Balance Header Styles ---
    balanceCard: {
        backgroundColor: COLORS.primary,
        padding: 30,
        margin: 20,
        borderRadius: 14,
        position: 'relative',
        overflow: 'hidden',
    },
    balanceHeader: {
        fontSize: 14,
        color: COLORS.subtle,
        fontWeight: '500',
    },
    balanceAmount: {
        fontSize: 36,
        color: COLORS.card,
        fontWeight: '800',
        marginVertical: 4,
    },
    balanceMuted: {
        fontSize: 12,
        color: COLORS.subtle,
        opacity: 0.8,
    },
    balanceIcon: {
        position: 'absolute',
        top: 25,
        right: 20,
        opacity: 0.3,
    },

    // --- Form & Input Styles ---
    formCard: {
        backgroundColor: COLORS.card,
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 14,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    formTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        color: COLORS.text,
        marginTop: 15,
        fontWeight: "600",
    },
    input: {
        backgroundColor: COLORS.background,
        borderRadius: 10,
        padding: 12,
        marginTop: 6,
        borderWidth: 1,
        borderColor: COLORS.subtle,
        fontSize: 16,
    },
    button: {
        marginTop: 24,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.success,
        paddingVertical: 14,
        borderRadius: 12,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: COLORS.card,
        fontWeight: "700",
        fontSize: 15,
    },
    feeSummary: {
        marginTop: 10,
        paddingHorizontal: 5,
    },
    feeText: {
        fontSize: 12,
        color: COLORS.muted,
    },
    feeTotalText: {
        fontSize: 14,
        color: COLORS.primary,
        marginTop: 4,
        fontWeight: '600',
    },
    balanceWarning: {
        fontSize: 12,
        color: COLORS.danger,
        marginTop: 10,
        paddingHorizontal: 5,
        fontWeight: '600',
    },

    // --- Bank Selector Styles ---
    bankSelectorContainer: {
        marginBottom: 15,
        paddingVertical: 5,
        marginHorizontal: -20,
    },
    bankButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        marginHorizontal: 5,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.subtle,
        minWidth: 80,
        backgroundColor: COLORS.background,
    },
    bankButtonSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 3,
    },
    bankText: {
        fontSize: 12,
        marginTop: 4,
        color: COLORS.text,
        fontWeight: '600',
        textAlign: 'center',
    },
    bankTextSelected: {
        color: COLORS.card,
    },

    // --- Transaction History Styles ---
    transactionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.subtle,
    },
    txInfo: {
        flex: 1,
    },
    txAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    txDate: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 2,
    },
    txStatusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txStatus: {
        fontSize: 13,
        fontWeight: '600',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        marginRight: 8,
    },
    txStatusCompleted: {
        backgroundColor: COLORS.success + '1A',
        color: COLORS.success,
    },
    txStatusPending: {
        backgroundColor: COLORS.danger + '1A',
        color: COLORS.danger,
    },
    mutedText: {
        fontSize: 14,
        color: COLORS.muted,
        textAlign: 'center',
        padding: 10,
    },
    
    // --- Error Styles ---
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.danger + '1A',
        padding: 10,
        borderRadius: 8,
        marginTop: 10,
    },
    errorText: {
        color: COLORS.danger,
        marginLeft: 8,
        fontSize: 13,
        fontWeight: '600',
    },

    // --- Modal Styles ---
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    modalContent: {
        backgroundColor: COLORS.card,
        borderRadius: 15,
        padding: 25,
        width: '85%',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 3.84, },
            android: { elevation: 5, },
        }),
    },
    detailModalContent: {
        width: '95%',
        paddingVertical: 30,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 15,
        textAlign: 'center',
        color: COLORS.text,
    },
    modalText: {
        fontSize: 15,
        color: COLORS.text,
        marginBottom: 20,
        textAlign: 'center',
        lineHeight: 22,
    },
    modalSummary: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 5,
    },
    modalSummaryTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: COLORS.subtle,
        marginTop: 5,
    },
    modalSummaryText: {
        fontSize: 14,
        color: COLORS.muted,
    },
    modalSummaryValue: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
    },
    modalButtonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalButtonCancel: {
        backgroundColor: COLORS.subtle,
        marginRight: 10,
    },
    modalButtonConfirm: {
        backgroundColor: COLORS.primary,
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },

    // --- Detail Modal Specific Styles ---
    detailContainer: {
        marginBottom: 20,
        paddingHorizontal: 5,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.subtle + '50',
    },
    detailLabel: {
        fontSize: 14,
        color: COLORS.muted,
        fontWeight: '500',
    },
    detailValue: {
        fontSize: 14,
        color: COLORS.text,
        fontWeight: '600',
    },
    detailDivider: {
        height: 1,
        backgroundColor: COLORS.subtle,
        marginVertical: 10,
    },
    detailTotalLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    detailTotalValue: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
    }
});
