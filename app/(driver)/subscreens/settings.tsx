import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

// --- Color Palette ---
const COLORS = {
    primary: "#4B0082",
    accent: "#7A52AA",
    background: "#F2F4F8", // Main background
    card: "#FFFFFF", // Card background
    text: "#1F2937", // Primary text
    muted: "#6B7280", // Muted text (for values)
    subtle: "#E0E3EB", // Borders / subtle backgrounds
    danger: "#B91C1C", // Red for danger
    dangerBackground: "#FEE2E2", // Light red background
};

// --- Main Settings Component ---
export default function SettingsScreen() {
    const router = useRouter();

    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [settings, setSettings] = useState({
        sort: "By Distance",
        layout: "Compact",
        metrics: "Enabled",
        theme: "Light",
        refresh: "Every 30s",
        alerts: "Enabled",
    });

    const closeMenu = () => setActiveMenu(null);

    const updateSetting = (key: keyof typeof settings, value: string) => {
        setSettings((prev) => ({ ...prev, [key]: value }));
        setActiveMenu(null);
    };

    const getSubOptions = (key: keyof typeof settings): string[] => {
        switch (key) {
            case "sort":
                return ["By Distance", "By Payout", "By Time"];
            case "layout":
                return ["Compact", "Expanded"];
            case "metrics":
                return ["Enabled", "Disabled"];
            case "theme":
                return ["Light", "Dark"];
            case "refresh":
                return ["Every 15s", "Every 30s", "Every 60s"];
            case "alerts":
                return ["Enabled", "Disabled"];
            default:
                return [];
        }
    };

    const handleReset = () => {
        Alert.alert(
            "Reset Settings",
            "Are you sure you want to reset all dashboard settings?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Reset",
                    style: "destructive",
                    onPress: () => {
                        setSettings({
                            sort: "By Distance",
                            layout: "Compact",
                            metrics: "Enabled",
                            theme: "Light",
                            refresh: "Every 30s",
                            alerts: "Enabled",
                        });
                    },
                },
            ]
        );
    };

    // --- Reusable Row Component ---
    // This renders the pressable row and its associated modal
    const RenderSettingRow = ({
        iconName,
        iconType,
        text,
        settingKey,
    }: {
        iconName: any;
        iconType: "Ionicons" | "MaterialCommunityIcons";
        text: string;
        settingKey: keyof typeof settings;
    }) => (
        <>
            <Pressable
                onPress={() => setActiveMenu(settingKey)}
                style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: pressed ? COLORS.subtle : COLORS.card },
                ]}
            >
                {/* Icon */}
                <View style={styles.optionIconContainer}>
                    {iconType === "Ionicons" ? (
                        <Ionicons name={iconName} size={22} color={COLORS.primary} />
                    ) : (
                        <MaterialCommunityIcons
                            name={iconName}
                            size={22}
                            color={COLORS.primary}
                        />
                    )}
                </View>

                {/* Text (Label + Value) */}
                <View style={styles.optionTextContainer}>
                    <Text style={styles.optionText}>{text}</Text>
                    <Text style={styles.optionValue}>{settings[settingKey]}</Text>
                </View>

                {/* Chevron */}
                <Ionicons
                    name="chevron-forward"
                    size={22}
                    color={COLORS.muted}
                />
            </Pressable>

            {/* Popup Modal */}
            <Modal
                visible={activeMenu === settingKey}
                transparent
                animationType="fade"
                onRequestClose={closeMenu}
            >
                <Pressable style={styles.modalOverlay} onPress={closeMenu}>
                    {/* This inner Pressable stops the modal from closing when tapping inside it */}
                    <Pressable style={styles.modalContent}>
                        {/* Modal Header */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>{text}</Text>
                            <Pressable onPress={closeMenu} style={styles.closeButton}>
                                <Ionicons name="close" size={24} color={COLORS.muted} />
                            </Pressable>
                        </View>

                        {/* Modal Options */}
                        <ScrollView>
                            {getSubOptions(settingKey).map((option) => {
                                const isSelected = settings[settingKey] === option;
                                return (
                                    <Pressable
                                        key={option}
                                        onPress={() => updateSetting(settingKey, option)}
                                        style={({ pressed }) => [
                                            styles.modalOption,
                                            {
                                                backgroundColor: pressed
                                                    ? COLORS.subtle
                                                    : "transparent",
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.modalOptionText,
                                                isSelected && styles.modalOptionSelected,
                                            ]}
                                        >
                                            {option}
                                        </Text>
                                        {isSelected && (
                                            <Ionicons
                                                name="checkmark"
                                                size={22}
                                                color={COLORS.primary}
                                            />
                                        )}
                                    </Pressable>
                                );
                            })}
                        </ScrollView>
                    </Pressable>
                </Pressable>
            </Modal>
        </>
    );

    // --- Main Render ---
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                
                <RenderSettingRow
                    iconName="sort-variant"
                    iconType="MaterialCommunityIcons"
                    text="Sort Deliveries"
                    settingKey="sort"
                />

                <RenderSettingRow
                    iconName="grid-outline"
                    iconType="Ionicons"
                    text="Change Layout Style"
                    settingKey="layout"
                />

                <RenderSettingRow
                    iconName="stats-chart-outline"
                    iconType="Ionicons"
                    text="Performance Metrics"
                    settingKey="metrics"
                />

                <RenderSettingRow
                    iconName="color-palette-outline"
                    iconType="Ionicons"
                    text="App Theme"
                    settingKey="theme"
                />

                <RenderSettingRow
                    iconName="refresh-auto"
                    iconType="MaterialCommunityIcons"
                    text="Auto-Refresh"
                    settingKey="refresh"
                />

                <RenderSettingRow
                    iconName="notifications-outline"
                    iconType="Ionicons"
                    text="New Delivery Alerts"
                    settingKey="alerts"
                />

                {/* Danger Zone / Reset Button */}
                <Pressable
                    onPress={handleReset}
                    style={({ pressed }) => [
                        styles.option,
                        styles.dangerOption,
                        {
                            backgroundColor: pressed
                                ? "#FCA5A5"
                                : COLORS.dangerBackground,
                        },
                    ]}
                >
                    <View style={styles.optionIconContainer}>
                        <Ionicons
                            name="refresh-circle-outline"
                            size={22}
                            color={COLORS.danger}
                        />
                    </View>
                    <View style={styles.optionTextContainer}>
                        <Text style={[styles.optionText, styles.dangerText]}>
                            Reset Dashboard Settings
                        </Text>
                    </View>
                </Pressable>

                <View style={styles.footerSpace} />
            </ScrollView>
        </View>
    );
}

// --- Stylesheet ---
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    content: { paddingVertical: 20, paddingHorizontal: 16 },
    option: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    optionIconContainer: {
        width: 32,
        alignItems: "center",
        marginRight: 16,
    },
    optionTextContainer: {
        flex: 1,
    },
    optionText: {
        fontSize: 16,
        color: COLORS.text,
        fontWeight: "600",
    },
    optionValue: {
        fontSize: 14,
        color: COLORS.muted,
        fontWeight: "500",
        marginTop: 2, // Spacing between label and value
    },
    dangerOption: {
        backgroundColor: COLORS.dangerBackground,
    },
    dangerText: {
        color: COLORS.danger,
        fontWeight: "600",
    },
    footerSpace: { height: 50 },

    // --- Popup Modal Styles ---
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)", // Dimmed background
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "90%",
        maxHeight: "70%", // Prevent modal from being too tall
        backgroundColor: COLORS.background, // Use background color
        borderRadius: 16,
        overflow: "hidden", // Ensures children follow border radius
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 10,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.subtle,
        backgroundColor: COLORS.card, // Header can have a white bg
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.text,
    },
    closeButton: {
        padding: 4, // Bigger tap target
    },
    modalOption: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16, // Clean padding
    },
    modalOptionText: {
        fontSize: 16,
        color: COLORS.text,
        flex: 1, // Ensure text wraps if needed
    },
    modalOptionSelected: {
        fontWeight: "700",
        color: COLORS.primary, // Highlight selected text
    },
});

